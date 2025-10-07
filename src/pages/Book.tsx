import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { Calendar, MapPin, Car, Users, Clock } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import bookSidebar from "@/assets/book-sidebar.jpg";
import { motion } from "framer-motion";

const Book = () => {
  // Temple Trips State
  const [templePackage, setTemplePackage] = useState<"full" | "half">("full");
  const [templeDate, setTempleDate] = useState<Date | null>(null);
  const [templeName, setTempleName] = useState("");
  const [templePhone, setTemplePhone] = useState("");

  // Custom & Tourism State
  const [customRange, setCustomRange] = useState<"under200" | "over200">("under200");
  const [customDate, setCustomDate] = useState<Date | null>(null);
  const [customName, setCustomName] = useState("");
  const [customPhone, setCustomPhone] = useState("");
  const [customPickup, setCustomPickup] = useState("");
  const [customDrop, setCustomDrop] = useState("");
  const [customKm, setCustomKm] = useState("");

  // Local Trips State
  const [localDate, setLocalDate] = useState<Date | null>(null);
  const [localName, setLocalName] = useState("");
  const [localPhone, setLocalPhone] = useState("");
  const [localDuration, setLocalDuration] = useState("");
  const [localPickup, setLocalPickup] = useState("");
  const [localDrop, setLocalDrop] = useState("");

  const templeDestinations = [
    { name: "Vaitheeswaran Koil", timing: "6 AM - 1 PM & 4 PM - 9 PM" },
    { name: "Thirunallar Koil", timing: "6 AM - 1 PM & 4 PM - 9 PM" },
    { name: "Thiruvarur Temple", timing: "Custom Timing" },
    { name: "Kumbakonam Temples", timing: "Full Day Available" },
    { name: "Chidambaram Temple", timing: "Custom Timing" },
  ];

  const handleTempleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!templeDate || !templeName || !templePhone) {
      toast.error("Please fill in all required fields");
      return;
    }

    const price = templePackage === "full" ? "₹3549" : "₹1799";
    const duration = templePackage === "full" ? "12 hours" : "6 hours";
    
    const bookingDetails = `
*Temple Trip Booking*

📅 Date: ${templeDate.toLocaleDateString()}
🎫 Package: ${duration} - ${price}
👤 Name: ${templeName}
📞 Phone: ${templePhone}
    `.trim();

    const whatsappUrl = `https://wa.me/918778072747?text=${encodeURIComponent(bookingDetails)}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirecting to WhatsApp to confirm your booking!");
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!customDate || !customName || !customPhone || !customPickup || !customDrop || !customKm) {
      toast.error("Please fill in all required fields");
      return;
    }

    const range = customRange === "under200" ? "Up to 200 km" : "Above 200 km";
    const estimatedPrice = `₹${parseInt(customKm) * 20}`;
    
    const bookingDetails = `
*Custom & Tourism Booking*

📅 Date: ${customDate.toLocaleDateString()}
🚗 Distance Range: ${range}
📏 Estimated KM: ${customKm} km
💰 Estimated Quote: ${estimatedPrice} (Custom Pricing)
📍 Pickup: ${customPickup}
📍 Drop: ${customDrop}
👤 Name: ${customName}
📞 Phone: ${customPhone}
    `.trim();

    const whatsappUrl = `https://wa.me/918778072747?text=${encodeURIComponent(bookingDetails)}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirecting to WhatsApp for custom quote!");
  };

  const handleLocalSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!localDate || !localName || !localPhone || !localDuration || !localPickup || !localDrop) {
      toast.error("Please fill in all required fields");
      return;
    }

    const estimatedPrice = `₹${parseInt(localDuration) * 500}`;
    
    const bookingDetails = `
*Local Trip Booking*

📅 Date: ${localDate.toLocaleDateString()}
⏰ Duration: ${localDuration} hours
💰 Estimated Price: ${estimatedPrice} (₹500/hour)
📍 Pickup: ${localPickup}
📍 Drop: ${localDrop}
👤 Name: ${localName}
📞 Phone: ${localPhone}
    `.trim();

    const whatsappUrl = `https://wa.me/918778072747?text=${encodeURIComponent(bookingDetails)}`;
    window.open(whatsappUrl, "_blank");
    
    toast.success("Redirecting to WhatsApp to confirm your booking!");
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="relative py-24 h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${bookSidebar})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 container mx-auto px-4 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white uppercase mb-4">
            Book Your Divine Journey
          </h1>
          <p className="text-lg md:text-xl text-white/95 playfair italic">
            Choose your perfect travel package
          </p>
        </motion.div>
      </section>

      {/* Booking Tabs */}
      <section className="py-12 container mx-auto px-4 -mt-12">
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Main Booking Tabs */}
          <div className="md:col-span-2">
            <Tabs defaultValue="temple" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="temple" className="text-sm md:text-base">
                  <Calendar className="w-4 h-4 mr-2" />
                  Temple Trips
                </TabsTrigger>
                <TabsTrigger value="custom" className="text-sm md:text-base">
                  <MapPin className="w-4 h-4 mr-2" />
                  Custom & Tourism
                </TabsTrigger>
                <TabsTrigger value="local" className="text-sm md:text-base">
                  <Car className="w-4 h-4 mr-2" />
                  Local Trips
                </TabsTrigger>
              </TabsList>

              {/* Temple Trips Tab */}
              <TabsContent value="temple">
                <Card className="shadow-xl fade-in-up">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Calendar className="w-8 h-8 text-secondary" />
                      <h2 className="text-3xl font-bold text-primary">Temple Trips</h2>
                    </div>
                    
                    <form onSubmit={handleTempleSubmit} className="space-y-6">
                      {/* Package Selection */}
                      <div>
                        <Label className="text-lg font-semibold mb-4 block">Select Package *</Label>
                        <RadioGroup value={templePackage} onValueChange={(val) => setTemplePackage(val as "full" | "half")}>
                          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-secondary/5 transition-colors">
                            <RadioGroupItem value="full" id="full" />
                            <Label htmlFor="full" className="flex-1 cursor-pointer">
                              <span className="font-bold text-lg">Full Day Trip</span>
                              <span className="block text-sm text-muted-foreground">12 hours - ₹3549</span>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-secondary/5 transition-colors">
                            <RadioGroupItem value="half" id="half" />
                            <Label htmlFor="half" className="flex-1 cursor-pointer">
                              <span className="font-bold text-lg">Half Day Trip</span>
                              <span className="block text-sm text-muted-foreground">6 hours - ₹1799</span>
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      {/* Date */}
                      <div>
                        <Label>Select Date *</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                          <DatePicker
                            selected={templeDate}
                            onChange={(date: Date | null) => setTempleDate(date)}
                            minDate={new Date()}
                            dateFormat="dd/MM/yyyy"
                            placeholderText="Pick a date"
                            className="w-full pl-10 pr-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="temple-name">Your Name *</Label>
                          <Input
                            id="temple-name"
                            value={templeName}
                            onChange={(e) => setTempleName(e.target.value)}
                            placeholder="Full name"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="temple-phone">Phone Number *</Label>
                          <Input
                            id="temple-phone"
                            type="tel"
                            value={templePhone}
                            onChange={(e) => setTemplePhone(e.target.value)}
                            placeholder="+91 XXXXXXXXXX"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      >
                        Book Temple Trip via WhatsApp
                      </Button>
                      
                      <p className="text-sm text-center text-muted-foreground">
                        Final pricing and confirmation via WhatsApp
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Custom & Tourism Tab */}
              <TabsContent value="custom">
                <Card className="shadow-xl fade-in-up">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <MapPin className="w-8 h-8 text-secondary" />
                      <h2 className="text-3xl font-bold text-primary">Custom & Tourism</h2>
                    </div>
                    
                    <form onSubmit={handleCustomSubmit} className="space-y-6">
                      {/* Distance Range */}
                      <div>
                        <Label className="text-lg font-semibold mb-4 block">Distance Range *</Label>
                        <RadioGroup value={customRange} onValueChange={(val) => setCustomRange(val as "under200" | "over200")}>
                          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-secondary/5 transition-colors">
                            <RadioGroupItem value="under200" id="under200" />
                            <Label htmlFor="under200" className="flex-1 cursor-pointer">
                              <span className="font-bold text-lg">Up to 200 km</span>
                              <span className="block text-sm text-muted-foreground">Custom Pricing</span>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-secondary/5 transition-colors">
                            <RadioGroupItem value="over200" id="over200" />
                            <Label htmlFor="over200" className="flex-1 cursor-pointer">
                              <span className="font-bold text-lg">Above 200 km</span>
                              <span className="block text-sm text-muted-foreground">Custom Pricing</span>
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      {/* Date */}
                      <div>
                        <Label>Travel Date *</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                          <DatePicker
                            selected={customDate}
                            onChange={(date: Date | null) => setCustomDate(date)}
                            minDate={new Date()}
                            dateFormat="dd/MM/yyyy"
                            placeholderText="Pick a date"
                            className="w-full pl-10 pr-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                        </div>
                      </div>

                      {/* Locations & Distance */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="custom-pickup">Pickup Location *</Label>
                          <Input
                            id="custom-pickup"
                            value={customPickup}
                            onChange={(e) => setCustomPickup(e.target.value)}
                            placeholder="e.g., Mayiladuthurai"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="custom-drop">Drop Location *</Label>
                          <Input
                            id="custom-drop"
                            value={customDrop}
                            onChange={(e) => setCustomDrop(e.target.value)}
                            placeholder="e.g., Kumbakonam"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="custom-km">Estimated Distance (KM) *</Label>
                        <Input
                          id="custom-km"
                          type="number"
                          min="1"
                          value={customKm}
                          onChange={(e) => setCustomKm(e.target.value)}
                          placeholder="Enter approximate distance"
                          required
                        />
                        {customKm && (
                          <p className="text-sm text-primary mt-2">
                            Estimated Quote: ₹{parseInt(customKm) * 20} (Base rate: ₹20/km)
                          </p>
                        )}
                      </div>

                      {/* Contact Details */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="custom-name">Your Name *</Label>
                          <Input
                            id="custom-name"
                            value={customName}
                            onChange={(e) => setCustomName(e.target.value)}
                            placeholder="Full name"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="custom-phone">Phone Number *</Label>
                          <Input
                            id="custom-phone"
                            type="tel"
                            value={customPhone}
                            onChange={(e) => setCustomPhone(e.target.value)}
                            placeholder="+91 XXXXXXXXXX"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      >
                        Get Custom Quote via WhatsApp
                      </Button>
                      
                      <p className="text-sm text-center text-muted-foreground">
                        Contact for custom pricing details
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Local Trips Tab */}
              <TabsContent value="local">
                <Card className="shadow-xl fade-in-up">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Car className="w-8 h-8 text-secondary" />
                      <h2 className="text-3xl font-bold text-primary">Local Trips</h2>
                    </div>
                    
                    <div className="bg-secondary/10 p-4 rounded-lg mb-6">
                      <p className="font-semibold text-lg">Up to 50 km - ₹500/hour</p>
                      <p className="text-sm text-muted-foreground">Perfect for short local journeys</p>
                    </div>
                    
                    <form onSubmit={handleLocalSubmit} className="space-y-6">
                      {/* Date */}
                      <div>
                        <Label>Travel Date *</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                          <DatePicker
                            selected={localDate}
                            onChange={(date: Date | null) => setLocalDate(date)}
                            minDate={new Date()}
                            dateFormat="dd/MM/yyyy"
                            placeholderText="Pick a date"
                            className="w-full pl-10 pr-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="local-duration">Duration (Hours) *</Label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground z-10" />
                          <Input
                            id="local-duration"
                            type="number"
                            min="1"
                            max="8"
                            value={localDuration}
                            onChange={(e) => setLocalDuration(e.target.value)}
                            placeholder="e.g., 4"
                            className="pl-10"
                            required
                          />
                        </div>
                        {localDuration && (
                          <p className="text-sm text-primary mt-2">
                            Estimated Price: ₹{parseInt(localDuration) * 500} ({localDuration} hours × ₹500)
                          </p>
                        )}
                      </div>

                      {/* Locations */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="local-pickup">Pickup Location *</Label>
                          <Input
                            id="local-pickup"
                            value={localPickup}
                            onChange={(e) => setLocalPickup(e.target.value)}
                            placeholder="Starting point"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="local-drop">Drop Location *</Label>
                          <Input
                            id="local-drop"
                            value={localDrop}
                            onChange={(e) => setLocalDrop(e.target.value)}
                            placeholder="Destination"
                            required
                          />
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="local-name">Your Name *</Label>
                          <Input
                            id="local-name"
                            value={localName}
                            onChange={(e) => setLocalName(e.target.value)}
                            placeholder="Full name"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="local-phone">Phone Number *</Label>
                          <Input
                            id="local-phone"
                            type="tel"
                            value={localPhone}
                            onChange={(e) => setLocalPhone(e.target.value)}
                            placeholder="+91 XXXXXXXXXX"
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      >
                        Book Local Trip via WhatsApp
                      </Button>
                      
                      <p className="text-sm text-center text-muted-foreground">
                        Final pricing confirmed via WhatsApp
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-4">Popular Temples</h3>
                <div className="space-y-3">
                  {templeDestinations.map((temple, index) => (
                    <div
                      key={index}
                      className="p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-medium">{temple.name}</h4>
                      <p className="text-sm text-muted-foreground">{temple.timing}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-secondary/5">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-3">Our Fleet</h3>
                <img src={bookSidebar} alt="Our fleet" className="rounded-lg mb-3 w-full" />
                <p className="text-sm text-foreground/80">
                  <strong>Well-Maintained Vehicles</strong><br />
                  AC & Non-AC Options<br />
                  Clean • Comfortable • Reliable<br />
                  Available 24/7 for your convenience
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-primary/5">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-3">
                  <Users className="w-5 h-5 inline mr-2" />
                  Waiting Charges
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="flex justify-between">
                    <span>Up to 3 hours:</span>
                    <span className="font-semibold">₹100</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Up to 6 hours:</span>
                    <span className="font-semibold">₹200</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    * Free pickup within 1km
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Book;
