const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-bef0fb">
      <div className="container mx-auto px-4">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-8"
          style={{ color: "#a61042" }}
        >
          Who Is REACH Corvee for?
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto mb-12">
          REACH Corvee for Home Furnishings Design is built for industry professionals who need to create, visualize, and present furnishing products with greater clarity, stronger storytelling, and improved market impact.
        </p>

        <div className="max-w-5xl mx-auto space-y-10 text-gray-700 text-lg">

          {/* Manufacturers */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Home furnishings manufacturers
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Develop collections, visualize product lines, and create launch-ready presentation assets for internal teams and buyers.
              </li>
              <li>
                Communicate product value more effectively before production and market release.
              </li>
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Furniture brands
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Shape product identity and present premium finishes with high-quality visuals.
              </li>
              <li>
                Build lifestyle-driven visuals that enhance brand perception and desirability.
              </li>
            </ul>
          </div>

          {/* Design teams */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Product design teams
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Explore design variations quickly and refine product forms more efficiently.
              </li>
              <li>
                Communicate design intent clearly during internal reviews and development stages.
              </li>
            </ul>
          </div>

          {/* Interior studios */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Interior styling studios
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Place furnishing products into curated room environments for client presentations.
              </li>
              <li>
                Deliver complete visual concepts that clients can easily understand and connect with.
              </li>
            </ul>
          </div>

          {/* Retail */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Retail and visual merchandising teams
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Create room scenes and display concepts that enhance product appeal in retail environments.
              </li>
              <li>
                Support coordinated and aspirational product storytelling for customers.
              </li>
            </ul>
          </div>

          {/* Ecommerce */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              E-commerce teams
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Generate rich product visuals and styled scenes for digital platforms.
              </li>
              <li>
                Help customers better understand product form, finish, and usage context online.
              </li>
            </ul>
          </div>

          {/* Export */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Export houses and sourcing teams
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Create premium visual presentations for global buyers and retail partners.
              </li>
              <li>
                Communicate product value more effectively across international markets.
              </li>
            </ul>
          </div>

          {/* Consultants */}
          <div>
            <h3 className="font-semibold text-primary mb-2">
              Design consultants and furnishing solution providers
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Present complete furnishing concepts with strong visual storytelling.
              </li>
              <li>
                Help clients align quickly around clear and compelling design directions.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhoIsThisFor;