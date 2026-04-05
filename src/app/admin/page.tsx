
"use client";

import React from "react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Inbox, Calendar, User, Phone, MapPin, Mail, MessageSquare } from "lucide-react";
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
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6 bg-background">
        <h1 className="text-4xl font-bold text-primary">Access Denied</h1>
        <p className="text-muted-foreground max-w-md text-lg">
          This secure portal is reserved for administrative personnel. Please sign in to verify credentials.
        </p>
        <Button asChild size="lg" className="rounded-full px-10">
          <a href="/">Return Home</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl font-bold tech-gradient">Leads Dashboard</h1>
            <p className="text-muted-foreground text-lg">Inbound technical project inquiries.</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="px-6 py-2 text-lg rounded-full bg-primary/10 text-primary border-primary/20">
              {requests?.length || 0} Total Requests
            </Badge>
          </div>
        </div>

        {!requests || requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-muted-foreground glass-card rounded-[3rem] border-dashed">
            <Inbox size={80} className="mb-6 opacity-10" />
            <p className="text-2xl font-medium">System Idle: No Pending Leads</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {requests.map((request: any) => (
              <Card key={request.id} className="glass-card overflow-hidden border-white/10 rounded-[2rem] hover:border-primary/30 transition-all">
                <CardHeader className="border-b border-white/5 bg-white/[0.02] p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <User size={32} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-bold">{request.clientName}</CardTitle>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-2 font-mono">
                          <Calendar size={14} className="text-primary" />
                          {new Date(request.requestDate).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <Badge className="w-fit h-fit px-4 py-1 rounded-full bg-secondary/10 text-secondary border-secondary/20">
                      New Lead
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-10">
                  <div className="grid md:grid-cols-3 gap-12">
                    <div className="space-y-6">
                      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Identity</h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                          <Phone size={20} className="text-primary" />
                          <a href={`tel:${request.clientPhoneNumber}`} className="font-semibold text-lg">{request.clientPhoneNumber}</a>
                        </div>
                        <div className="flex items-center gap-4 text-muted-foreground">
                          <Mail size={20} className="text-primary" />
                          <span className="font-semibold">{request.clientEmail || 'N/A'}</span>
                        </div>
                        <div className="flex items-center gap-4 text-muted-foreground">
                          <MapPin size={20} className="text-primary" />
                          <span className="font-semibold">{request.clientAddress || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:col-span-2 space-y-6 border-l border-white/5 md:pl-12">
                      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Inquiry Body</h4>
                      <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                        <p className="text-lg leading-relaxed text-foreground/80 italic">
                          {request.clientMessage ? `"${request.clientMessage}"` : "No project description provided."}
                        </p>
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button asChild size="lg" className="rounded-full px-10 h-14 text-lg font-bold bg-green-600 hover:bg-green-700 text-white gap-3 shadow-xl shadow-green-600/20">
                          <a href={`https://wa.me/${request.clientPhoneNumber.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer">
                            Reply on WhatsApp <MessageSquare size={20} />
                          </a>
                        </Button>
                      </div>
                    </div>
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
