import { Search, Sparkles, Users, Image, MessageSquare, Layers } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Search,
      title: "Faster Design Exploration",
      description:
        "Move through multiple furniture and furnishing concepts quickly, allowing teams to evaluate more options and make better design decisions early in the process."
    },
    {
      icon: Sparkles,
      title: "Stronger Product Storytelling",
      description:
        "Present products not just as standalone objects but within lifestyle-driven room settings that enhance emotional appeal and commercial value."
    },
    {
      icon: Users,
      title: "Better Internal Alignment",
      description:
        "High-quality visuals help design, merchandising, marketing, and leadership teams align faster with clearer understanding and fewer ambiguities."
    },
    {
      icon: Image,
      title: "More Aspirational Presentations",
      description:
        "Realistic materials, textures, and room visualizations make products appear more premium, refined, and ready for launch or buyer presentations."
    },
    {
      icon: MessageSquare,
      title: "More Effective Client Communication",
      description:
        "Showing products in context makes it easier for clients and buyers to understand the concept, leading to faster approvals and confident decisions."
    },
    {
      icon: Layers,
      title: "Stronger Marketing and Sales Assets",
      description:
        "Generate high-quality visuals that can be used across catalogs, campaigns, e-commerce, and presentations, ensuring consistent and impactful communication."
    }
  ];

  return (
    <section className="py-16 bg-white text-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-024959">
          Benefits of REACH Corvee
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Create powerful furnishing visuals, improve design clarity, and enhance product storytelling across every stage of development and presentation.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-bef0fb p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-0a829e mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;