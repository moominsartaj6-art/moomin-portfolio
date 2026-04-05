
"use client";

import React from "react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Inbox, Calendar, User, Mail, Phone, MapPin } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function AdminDashboard() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const { firestore } = useFirestore();

  const requestsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "project_requests"), orderBy("requestDate", "desc"));
  }, [firestore]);

  const { data: requests, isLoading: isDataLoading } = useCollection(requestsQuery);

  if (isAuthLoading || isDataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-3xl font-bold">Admin Access Required</h1>
        <p className="text-muted-foreground max-w-md">
          Please sign in with an authorized account to view project inquiries.
        </p>
        <div className="p-4 bg-muted rounded-xl text-sm">
          Tip: You can enable anonymous sign-in or password auth in the Firebase Console.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Project Inquiries</h1>
            <p className="text-muted-foreground">Review and manage client requests submitted via the portfolio.</p>
          </div>
          <Badge variant="secondary" className="px-4 py-1 text-lg">
            {requests?.length || 0} Total
          </Badge>
        </div>

        {!requests || requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-muted-foreground bg-muted/20 rounded-3xl border border-dashed">
            <Inbox size={64} className="mb-4 opacity-20" />
            <p className="text-xl font-medium">No inquiries yet</p>
            <p className="text-sm">When clients fill out the form, they will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {requests.map((request: any) => (
              <Card key={request.id} className="glass-card overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <User size={20} />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{request.clientName}</CardTitle>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <Calendar size={12} />
                        {new Date(request.requestDate).toLocaleDateString()} at {new Date(request.requestDate).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-primary">{request.serviceRequested}</Badge>
                </CardHeader>
                <CardContent className="p-6 grid md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Contact Details</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail size={16} className="text-muted-foreground" />
                        <a href={`mailto:${request.clientEmail}`} className="hover:text-primary transition-colors">{request.clientEmail}</a>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone size={16} className="text-muted-foreground" />
                        <a href={`tel:${request.clientPhoneNumber}`} className="hover:text-primary transition-colors">{request.clientPhoneNumber}</a>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin size={16} className="text-muted-foreground" />
                        <span>{request.clientAddress}</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Project Requirements</h4>
                    <p className="text-sm leading-relaxed p-4 bg-muted/30 rounded-2xl border">
                      {request.projectRequirements}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
