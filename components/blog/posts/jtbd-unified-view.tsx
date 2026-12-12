import type { ReactNode } from 'react';
import Link from 'next/link';
import ZoomableFigure from '@/components/blog/ZoomableFigure';

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const mapAlt =
  'Unified map of jobs-to-be-done frameworks. Rows for Tony Ulwick, Bob Moesta, Strategyzer, Reforge, and Agile user stories. Columns for actor, context, job, result, product, alternatives, and actions, using a Netflix example.';

export default function JtbdUnifiedView() {
  return (
    <>
      <p>
        There are many models that try to explain <strong>what’s really going on between a person and the product they use</strong>. Although they might look very different, at their core, they describe the same phenomenon but from different angles and in different languages.
      </p>
      <p>
        I remember in my early years as a growth operator, I was bouncing from one framework to another, desperately trying to make a better sense of what I observed on demo calls and product discovery interviews.
      </p>
      <p>
        As I gained more experience, I began to see parallels across models and to build a “mental map” of how elements of one framework connect to those of others.
      </p>
      <blockquote>
        <p>
          In this article, I’ll make an attempt to reconcile different Jobs-to-be-done (JTBD) frameworks and other models and get a sneak peek into the underlying “physics”, visualized into a “Unified map”:
        </p>
      </blockquote>

      <ZoomableFigure
        src="/blog/jtbd/unified-map.jpg"
        zoomSrc="/blog/jtbd/unified-map-large.jpg"
        zoomWidth={3600}
        zoomHeight={2088}
        alt={mapAlt}
        title="Unified map"
        width={2200}
        height={1276}
        priority
      />

      <h2 id="popular-jtbd-frameworks">Popular JTBD Frameworks and their Alternatives</h2>
      <p>
        Although there are many more out there, only a handful are well-recognized and distinctive enough. As I’m not aiming to connect every dot, but rather illustrate the underlying thinking by linking a handful of them, I’ll focus on these five:
      </p>
      <ul>
        <li>JTBDs by Tony Ulwick</li>
        <li>JTBDs by Bob Moesta</li>
        <li>Strategyzer’s Value Proposition Canvas</li>
        <li>Reforge’s Use Cases</li>
        <li>Agile User Stories</li>
      </ul>

      <h3 id="jtbd-tony-ulwick">JTBDs by Tony Ulwick</h3>
      <p>
        Probably the most well-known of the bunch. Ulwick developed his framework in the early ’90s, primarily for larger enterprises to help them innovate “in the right place”. It’s also the most research-heavy framework with a JTBD artifact being just a part of a larger <Ext href="https://strategyn.com/">Outcome-driven-innovation (ODI) system</Ext>.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/ulwick.png"
        alt="Tony Ulwick’s jobs-to-be-done diagram, part of his outcome-driven innovation system."
        width={1840}
        height={1126}
        caption="JTBDs by Tony Ulwick"
      />

      <h3 id="jtbd-bob-moesta">JTBDs by Bob Moesta</h3>
      <p>
        <Ext href="https://therewiredgroup.com/learn/complete-guide-jobs-to-be-done/">Moesta’s version</Ext> grew out of his work with Clayton Christensen at Harvard (sometimes this framework is attributed to Clayton). His method is more geared towards understanding the existing product{'<>'}market interaction, rather than innovation.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/moesta.png"
        alt="Bob Moesta’s jobs-to-be-done forces diagram: push, pull, anxiety, and habit."
        width={2048}
        height={1311}
        caption="JTBDs by Bob Moesta"
      />

      <h3 id="value-proposition-canvas">Strategyzer’s Value Proposition Canvas</h3>
      <p>
        <Ext href="https://www.strategyzer.com/library/the-value-proposition-canvas">Strategyzer’s Value Proposition Canvas</Ext> is a complementary framework for their <Ext href="https://www.strategyzer.com/library/the-business-model-canvas">Business Model Canvas</Ext> — a visual tool to check if the product fits the customer’s needs. It became most popular in startup ecosystems because it’s fast, visual, and easy to iterate on with tight time constraints.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/strategyzer.png"
        alt="Strategyzer Value Proposition Canvas, with the customer profile beside the value map."
        width={2000}
        height={1414}
        caption="Strategyzer’s Value Proposition Canvas"
      />

      <h3 id="reforge-use-cases">Reforge’s Use Cases</h3>
      <p>
        Originally introduced by Brian Balfour in his blog posts, it later became an <Ext href="https://www.reforge.com/c/marketing-strategy-eg/ms-product-marketing/market-analysis/craft-a-unique-value-proposition">established framework</Ext> under the Reforge brand. Although the meat of this framework is gated behind Reforge’s subscription, it’s a popular framework among product and product growth operators.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/reforge.png"
        alt="Reforge use case framework connecting persona, problem, alternative, and why."
        width={1200}
        height={674}
        caption="Reforge’s Use Cases"
      />

      <h3 id="agile-user-stories">Agile User Stories</h3>
      <p>
        User stories, and the <Ext href="https://guides.visual-paradigm.com/mastering-user-stories-a-comprehensive-guide-for-agile-development/">WHO-WHAT-WHY format</Ext> in particular, emerged from the Agile movement. Although it’s often used in the Delivery phase to connect customer stories and needs to specifications and requirements, it’s customer-focused, and I think it belongs here.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/agile.png"
        alt="Agile user story template: As a type of user, I want a goal, so that I get a benefit."
        width={1273}
        height={500}
        caption="Agile User Stories"
      />

      <h2 id="what-jtbd-frameworks-are-for">What are JTBD frameworks for?</h2>
      <p>
        People build models because reality is incomprehensibly complex and nuanced. To operate, we need to base our decision on <em>some</em> understanding of the “physics” of the phenomenon.
      </p>
      <p>
        Apart from satiating curiosity, models and frameworks must inform decisions. What should you do differently based on the insight a model provides? Will these decisions be “better,” i.e., lead to better outcomes?
      </p>
      <p>
        In the context of software and AI companies, founders and leaders want to “understand customers” to help mitigate the two biggest risks:
      </p>
      <ol>
        <li>Achieving a market-product fit</li>
        <li>Getting a product to the market</li>
      </ol>
      <p>JTBD models can help with key decisions like:</p>
      <ul>
        <li>As an early-stage startup, what should we build (what product)?</li>
        <li>What attributes/features of this product should we focus on?</li>
        <li>Which segment should we optimize for, and which should we ignore?</li>
        <li>How should we market our product?</li>
      </ul>

      <h2 id="unified-view">The Unified View of JTBD models</h2>
      <p>
        As I argued previously, all these frameworks look at the same phenomenon, the same reality under the hood, so naturally, a unified map should bring clarity and confidence to those getting started with JTBDs.
      </p>
      <p>
        Here’s the high-resolution copy of the map. You can use it as you like — just credit me.{' '}
        <a href="/blog/jtbd/unified-map-large.jpg" download>
          Download the high-resolution map
        </a>
        .
      </p>
      <ZoomableFigure
        src="/blog/jtbd/unified-map.jpg"
        zoomSrc="/blog/jtbd/unified-map-large.jpg"
        zoomWidth={3600}
        zoomHeight={2088}
        alt={mapAlt}
        width={2200}
        height={1276}
        caption="Unified view of Jobs-to-be-done frameworks, mkgproductlab.com"
      />

      <h2 id="one-phenomenon">Many Frameworks - One Phenomenon</h2>
      <p>
        There’s no escaping the subjectivity and ambiguity of the language when describing different elements of the phenomenon. Unlike physics and math, we can’t operate only in numbers.
      </p>
      <p>
        The terms I’ll use might not be the ones that explain it the best for you, so try to build your own “mental model” using your own categories and terms.
      </p>
      <p>
        If there’s one thing I hope readers will take away from this article, it’s a better understanding of the phenomenon’s “physics”, not a “new framework to replace my old framework”.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/human-realm.jpg"
        alt="Customer realm of the unified map: an office worker, tired after work, who wants to unwind, and feels motivated the next day."
        width={2222}
        height={809}
      />

      <h3 id="the-actor">The Actor</h3>
      <p>
        A person who interfaces with the product in some way. If aggregated by attributes, they create a segment. Choosing the right attributes is crucial and must be reverse-engineered from understanding and mapping the whole behavior first. Try to look beyond obvious demographics — “30 y.o. male” is not helpful if you sell a CRM.
      </p>
      <p>
        Although using different names, this is where the frameworks are most consistent, with little room for alternative interpretations.
      </p>

      <h3 id="the-context">The Context</h3>
      <p>
        What in this person’s environment prompted them to “want” something? What in their environment is different when they “want” (and later act) vs “don’t even think about it”?
      </p>
      <p>
        The biggest difference is between Bob Moesta’s framework and the rest. Bob views context as a “seed” for the struggling moment and for the actualization of the job.
      </p>
      <p>
        In a narrow sense, it can be viewed just as a customer problem, which Strategyzer’s framework does.
      </p>

      <h3 id="the-job">The Job</h3>
      <p>
        What they want to do at the high level. Without product context. “Drink water” is a job that humans have had for ages, regardless of whether there’s a bottled water on the shelf or a hand-crafted stone vessel in a cave.
      </p>
      <p>
        Tony Ulwick’s “Functional and Supporting” jobs map really well to Bob Moesta’s Push of the situation.
      </p>
      <p>
        Reforge and Agile have the “Job” part implicitly present in their “Problem” and “Goal and objective” blocks correspondingly.
      </p>

      <h3 id="the-result">The Result</h3>
      <p>
        What happened as a result of fulfilling a job that’s relevant to the actor in the context of the job? This includes both the emotional state and perception. Both “I’m not thirsty” and “I feel like I’m taking care of my hydration” are the end “states” in our water example.
      </p>
      <p>
        Might be the most confusing part with different frameworks using completely different languages. Although not intuitive, “Emotional jobs”, “Desired outcomes”, “Gains”, and “Benefits” all describe the same “end state”, which becomes clear if we look at annotations and examples.
      </p>
      <p>
        The elements above described a “human” realm of the human{'<>'}product interaction. Separating it from the “product” realm helps avoid biases and improve the quality of the decision-making.
      </p>
      <ZoomableFigure
        src="/blog/jtbd/product-realm.jpg"
        alt="Product realm of the unified map: a streaming service, alternatives such as games, exercise, and friends, and the actions of opening Netflix and resuming playback."
        width={1728}
        height={706}
      />

      <h3 id="the-product">The product</h3>
      <p>
        Could be a whole product or a specific feature, depending on the altitude at which we operate.
      </p>
      <p>
        Most frameworks don’t explicitly map this element, but rather assume it, as there’s no customer{'<>'}product interaction without, well, a product.
      </p>

      <h3 id="the-alternatives">The alternatives</h3>
      <p>
        A very important element that many frameworks don’t explicitly map. An act of “hiring” a product to do the job doesn’t happen in a vacuum. They have probably had this job for some time and fulfilled it somehow, with a “status quo” product. There are new ways to fulfill it as well. In our water example, all the alternatives are essentially similar products, but for “I want to unwind after work”, alternatives are not only streaming services, but an exercise, a walk, or even sleep.
      </p>
      <p>
        Both Reforge and Bob Moesta explicitly map two elements — the alternative itself (“Habit of the present” for Bob and “Alternatives” for Reforge) and the reasons why actors choose a given product over the alternative (Hiring and Firing criteria for Bob and “Why” for Reforge).
      </p>

      <h3 id="the-actions">The actions</h3>
      <p>
        The last piece of the product part is understanding what an actor must do <strong>in the product</strong> to fulfill their job. The result of this step is often a user journey map that lays out the product-specific actions and their cadence.
      </p>
      <p>
        In all frameworks, but Tony Ulwick’s, these are implied or belong to the further stages of the workflow (such as Customer journey maps), but it’s useful to map at least the key ones in the same view.
      </p>

      <h2 id="the-path-forward">The Path Forward</h2>
      <p>
        Although called Ontology, I expect this artifact and the analysis above to be used merely as an “elevator” to help view all these frameworks from a high altitude. With Gen AI’s penetration into our workflows, it’s increasingly important to:
      </p>
      <ul>
        <li>Treat every framework as an imperfect attempt to model the too-complex phenomenon.</li>
        <li>Try to get a holistic understanding of the underlying “physics”.</li>
        <li>Reserve critical judgment to humans (until we get true AGI).</li>
      </ul>
      <p>
        I write about B2B startups and growth. If you want to apply this to your own product and go-to-market, <Link href="/bookings">book a working session</Link>.
      </p>
    </>
  );
}
