
"use client";

import React from "react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Inbox, Calendar, User, Phone, MapPin } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";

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
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground">Recent project inquiries from your portfolio.</p>
          </div>
          <Badge variant="secondary" className="px-4 py-1 text-lg rounded-full">
            {requests?.length || 0} Inquiries
          </Badge>
        </div>

        {!requests || requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-muted-foreground bg-muted/10 rounded-3xl border border-dashed border-border/50">
            <Inbox size={64} className="mb-4 opacity-20" />
            <p className="text-xl font-medium">No inquiries yet</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {requests.map((request: any) => (
              <Card key={request.id} className="glass-card overflow-hidden border-border/50">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/30 bg-muted/5 p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <User size={24} />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold">{request.clientName}</CardTitle>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                        <Calendar size={12} />
                        {new Date(request.requestDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Contact Details</h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-base">
                          <Phone size={18} className="text-muted-foreground" />
                          <a href={`tel:${request.clientPhoneNumber}`} className="hover:text-primary transition-colors font-medium">
                            {request.clientPhoneNumber}
                          </a>
                        </div>
                        <div className="flex items-center gap-3 text-base">
                          <MapPin size={18} className="text-muted-foreground" />
                          <span className="font-medium">{request.clientAddress}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    <Button asChild variant="outline" className="rounded-full">
                      <a href={`https://wa.me/${request.clientPhoneNumber.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer">
                        Chat on WhatsApp
                      </a>
                    </Button>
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
