import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  phone: z.string().min(10, 'Please enter a valid phone number.'),
  email: z.string().email('Please enter a valid email address.'),
  eventType: z.string().min(1, 'Please select an event type.'),
  date: z.date({
    required_error: 'A date is required.',
  }),
  location: z.string().min(2, 'Please enter the location.'),
  people: z.string().min(1, 'Please select the number of people.'),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function BookingForm() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      eventType: '',
      location: '',
      people: '1',
      message: '',
    },
  });

  function onSubmit(data: FormValues) {
    const message = [
      `*New Enquiry from Makeup Studio by Kareena Website*`,
      ``,
      `*Name:* ${data.name}`,
      `*Phone:* ${data.phone}`,
      `*Email:* ${data.email}`,
      `*Event Type:* ${data.eventType}`,
      `*Event Date:* ${data.date ? new Date(data.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Not specified'}`,
      `*Location:* ${data.location}`,
      `*No. of People:* ${data.people}`,
      `*Message:* ${data.message || 'No additional message'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/918871302697?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    toast({
      title: "Opening WhatsApp…",
      description: "Your enquiry details are pre-filled. Just hit Send!",
      duration: 5000,
    });
    form.reset();
  }

  return (
    <section id="booking" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-muted/20 -skew-y-3 origin-bottom-right z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
        <div className="text-center mb-16">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">Reserve Your Date</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            Book Your <span className="text-primary">Appointment</span>
          </h2>
          <p className="mt-6 text-muted-foreground font-sans font-light max-w-xl mx-auto">
            Fill out the form below to inquire about my availability for your special day. 
            For immediate queries, you can also reach out via WhatsApp.
          </p>
        </div>

        <div className="bg-card p-8 md:p-12 rounded-sm shadow-xl border border-border/50">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" className="rounded-none border-b border-x-0 border-t-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0" {...field} />
                      </FormControl>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+91 00000 00000" type="tel" className="rounded-none border-b border-x-0 border-t-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0" {...field} />
                      </FormControl>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="your@email.com" type="email" className="rounded-none border-b border-x-0 border-t-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0" {...field} />
                      </FormControl>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="eventType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Event Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-none border-b border-x-0 border-t-0 focus:ring-0 focus:border-primary bg-transparent px-0">
                            <SelectValue placeholder="Select an event" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Bridal">Bridal Makeup</SelectItem>
                          <SelectItem value="Engagement">Engagement Makeup</SelectItem>
                          <SelectItem value="Reception">Reception Makeup</SelectItem>
                          <SelectItem value="Party">Party / Occasion</SelectItem>
                          <SelectItem value="Editorial">Editorial / Shoot</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col pt-1.5">
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80 mb-2">Event Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full justify-start text-left font-normal rounded-none border-b border-x-0 border-t-0 hover:bg-transparent hover:text-foreground px-0 h-10 shadow-none",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4 opacity-50" />
                              {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < new Date(new Date().setHours(0, 0, 0, 0))
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Event Location (Venue/City)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Marriott, Indore" className="rounded-none border-b border-x-0 border-t-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent px-0" {...field} />
                      </FormControl>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="people"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Number of People for Makeup</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-none border-b border-x-0 border-t-0 focus:ring-0 focus:border-primary bg-transparent px-0">
                            <SelectValue placeholder="Select number" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1">1 (Bride Only)</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3-5">3 - 5</SelectItem>
                          <SelectItem value="6+">6+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="font-sans text-xs text-destructive" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-sans text-xs uppercase tracking-widest text-foreground/80">Additional Details / Vision</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell me about your look, outfit, and any specific requirements..." 
                        className="resize-none min-h-[120px] rounded-sm border-border focus-visible:ring-primary focus-visible:border-primary bg-transparent mt-2" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="font-sans text-xs text-destructive" />
                  </FormItem>
                )}
              />

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <Button 
                  type="submit" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 rounded-none font-sans uppercase tracking-widest text-xs transition-colors"
                >
                  Send Enquiry
                </Button>
                
                <span className="text-muted-foreground font-sans text-sm italic">or</span>
                
                <a 
                  href="https://wa.me/918871302697" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white px-8 py-3.5 rounded-none font-sans uppercase tracking-widest text-xs transition-colors"
                >
                  <MessageCircle size={16} />
                  WhatsApp Us
                </a>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
