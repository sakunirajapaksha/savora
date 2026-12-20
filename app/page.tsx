
"use client";

import {
  Heart,
  Sparkles,
  Gift,
  CalendarHeart,
  ArrowRight,
  Menu,
  X,
  Star,
  WandSparkles,
} from "lucide-react";

import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Gift,
    title: "Birthday Websites",
    description: "Surprise someone special with a beautiful personalized birthday experience.",
  },
  {
    icon: Heart,
    title: "Anniversary Websites",
    description: "Turn your favourite memories and love story into a digital keepsake.",
  },
  {
    icon: CalendarHeart,
    title: "Digital Invitations",
    description: "Make every celebration unforgettable with elegant digital invitations.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    
    <main className="min-h-screen bg-[#fffaf8] text-[#43252e]">

     
{/* ==================== PREMIUM RESPONSIVE NAVBAR ==================== */}
<nav className="sticky top-0 z-50 border-b border-[#f0dce0] bg-[#fffaf8]/95 px-6 py-4 backdrop-blur-xl md:px-16">

  <div className="flex items-center justify-between">

    {/* LOGO */}
    <a href="#home" className="group">
      <h1 className="font-serif text-3xl font-bold tracking-[0.18em] text-[#8c3d55]">
        SAVORA<span className="text-[#d7a45b]">.</span>
      </h1>
      <p className="text-[9px] tracking-[0.22em] text-[#b47a88]">
        MADE WITH LOVE
      </p>
    </a>

    {/* DESKTOP NAVIGATION */}
    <div className="hidden items-center gap-9 md:flex">
      {[
        ["Home", "#home"],
        ["Services", "#services"],
        ["Our Work", "#work"],
        ["Contact", "#contact"],
        ["Pricing", "#pricing"],
      ].map(([name, link]) => (
        <a
          key={name}
          href={link}
          className="text-sm text-[#72515b] transition hover:text-[#a64f69]"
        >
          {name}
        </a>
      ))}
    </div>

    {/* DESKTOP BUTTON */}
    <a
      href="#contact"
      className="hidden rounded-full bg-[#8c3d55] px-7 py-3 text-sm text-white shadow-md transition hover:-translate-y-1 hover:bg-[#63283c] md:block"
    >
      Let's Create ♡
    </a>

    {/* MOBILE MENU BUTTON */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="rounded-xl bg-[#f9e9ed] p-3 text-[#8c3d55] md:hidden"
      aria-label="Toggle navigation menu"
    >
      {menuOpen ? <X size={22} /> : <Menu size={22} />}
    </button>

  </div>

  {/* MOBILE NAVIGATION */}
  {menuOpen && (
    <div className="mt-5 flex flex-col gap-2 border-t border-[#f0dce0] pt-5 md:hidden">

      {[
        ["Home", "#home"],
        ["Services", "#services"],
        ["Our Work", "#work"],
        ["Contact", "#contact"],
        ["Pricing", "#pricing"],
      ].map(([name, link]) => (
        <a
          key={name}
          href={link}
          onClick={() => setMenuOpen(false)}
          className="rounded-xl px-4 py-3 text-sm text-[#72515b] transition hover:bg-[#f9e9ed] hover:text-[#a64f69]"
        >
          {name}
        </a>
      ))}

      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className="mt-2 rounded-full bg-[#8c3d55] px-6 py-3 text-center text-sm text-white"
      >
        Let's Create Something Magical ♡
      </a>

    </div>
  )}

</nav>


{/* ==================== PREMIUM ANIMATED HERO ==================== */}
<section
  id="home"
  className="relative isolate flex min-h-[680px] items-center justify-center overflow-hidden bg-[#fff7f5] px-6 py-28 text-center md:min-h-[760px]"
>
  {/* BACKGROUND GLOW */}
  <div className="absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-[#f7dce5]/60 blur-[100px]" />
  <div className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#ead9c8]/50 blur-[100px]" />

  {/* FLOATING DECORATIONS */}
  {[
    { left: "10%", top: "20%", delay: 0 },
    { left: "85%", top: "25%", delay: 1 },
    { left: "18%", top: "75%", delay: 2 },
    { left: "80%", top: "78%", delay: 1.5 },
  ].map((item, index) => (
    <motion.div
      key={index}
      className="absolute text-[#d69aaa]/60"
      style={{ left: item.left, top: item.top }}
      animate={{ y: [0, -18, 0], rotate: [0, 12, -12, 0] }}
      transition={{
        duration: 4,
        delay: item.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {index % 2 === 0 ? <Heart size={25} /> : <Sparkles size={30} />}
    </motion.div>
  ))}

  {/* HERO CONTENT */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: "easeOut" }}
    className="mx-auto max-w-4xl"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#e9cbd3] bg-white/70 px-5 py-3 shadow-sm backdrop-blur-md"
    >
      <Sparkles size={15} className="text-[#c18b53]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9a5267]">
        A World Of Beautiful Possibilities
      </span>
    </motion.div>

    <h2 className="font-serif text-5xl font-medium leading-[1.2] tracking-tight text-[#43252e] md:text-7xl">
      Your Moments,
      <br />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="inline-block italic text-[#a64f69]"
      >
        Our Magic.
      </motion.span>
    </h2>

    <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[#876d73] md:text-base">
      From heartfelt birthday surprises to unforgettable love stories,
      we transform your beautiful ideas into personalized digital experiences.
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-4">
      <motion.a
        href="#services"
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="flex items-center gap-3 rounded-full bg-[#8c3d55] px-8 py-4 text-sm font-medium text-white shadow-xl shadow-[#8c3d55]/20"
      >
        Explore Experiences
        <ArrowRight size={17} />
      </motion.a>

      <motion.a
        href="#work"
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="rounded-full border border-[#d8b4bb] bg-white/60 px-8 py-4 text-sm text-[#8c3d55] backdrop-blur-md"
      >
        Discover Our Work
      </motion.a>
    </div>

    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="mt-20 flex flex-col items-center gap-3"
    >
      <span className="text-[9px] uppercase tracking-[0.4em] text-[#b47a88]">
        Scroll to discover
      </span>
      <div className="h-10 w-px bg-gradient-to-b from-[#b47a88] to-transparent" />
    </motion.div>
  </motion.div>
</section>

     

{/* ==================== PREMIUM SERVICES SECTION ==================== */}
<section
  id="services"
  className="relative overflow-hidden bg-[#fbf1f2] px-6 py-28 md:px-16"
>
  <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#efd5df]/50 blur-[100px]" />

  <div className="relative mx-auto max-w-6xl">

    {/* SECTION HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-16 text-center"
    >
      <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[#a64f69]">
        What We Create
      </span>

      <h2 className="mt-5 font-serif text-4xl font-medium md:text-6xl">
        Little Things,
        <span className="italic text-[#a64f69]"> Big Feelings.</span>
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#876d73]">
        Every celebration deserves something extraordinary.
        Explore our collection of personalized digital experiences.
      </p>
    </motion.div>

    {/* SERVICE CARDS */}
    <div className="grid gap-7 md:grid-cols-3">

      {[
        {
          icon: Gift,
          number: "01",
          title: "Birthday Surprises",
          subtitle: "Make their day magical",
          description:
            "Personalized birthday websites filled with beautiful photos, music, animations, games and heartfelt messages.",
          tags: ["Animations", "Music", "Memories"],
          color: "from-[#fce5ec] to-[#fff8f6]",
        },
        {
          icon: Heart,
          number: "02",
          title: "Love & Anniversary",
          subtitle: "Your story, beautifully told",
          description:
            "Celebrate your journey together with romantic timelines, shared memories, love letters and interactive surprises.",
          tags: ["Love Stories", "Photo Gallery", "Letters"],
          color: "from-[#f7e5e7] to-[#fff9f5]",
        },
        {
          icon: CalendarHeart,
          number: "03",
          title: "Digital Invitations",
          subtitle: "Invite with elegance",
          description:
            "Beautiful interactive invitations for birthdays, weddings and special celebrations.",
          tags: ["Custom Design", "RSVP", "Mobile Ready"],
          color: "from-[#f6eadb] to-[#fff9f1]",
        },
      ].map((service, index) => {
        const Icon = service.icon;

        return (
          <motion.div
            key={service.number}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            whileHover={{ y: -10 }}
            className={`group relative overflow-hidden rounded-[30px] border border-white bg-gradient-to-br ${service.color} p-8 shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#a64f69]/10`}
          >
            {/* NUMBER */}
            <div className="flex items-center justify-between">
              <span className="font-serif text-sm text-[#b47a88]">
                {service.number}
              </span>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-[#a64f69] shadow-sm transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                <Icon size={27} />
              </div>
            </div>

            {/* CONTENT */}
            <div className="mt-12">
              <p className="text-xs font-medium uppercase tracking-wider text-[#b47a88]">
                {service.subtitle}
              </p>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#512d39]">
                {service.title}
              </h3>

              <p className="mt-5 min-h-[100px] text-sm leading-7 text-[#876d73]">
                {service.description}
              </p>
            </div>

            {/* TAGS */}
            <div className="mt-7 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#e9cbd3] bg-white/70 px-3 py-2 text-[10px] text-[#9a5267]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* ACTION */}
            <a
              href="#contact"
              className="mt-9 flex items-center justify-between border-t border-[#e8cbd2] pt-6 text-sm font-semibold text-[#9a5267]"
            >
              Create Yours
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </a>

          </motion.div>
        );
      })}

    </div>

    {/* BOTTOM MESSAGE */}
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="mt-16 text-center font-serif text-lg italic text-[#a47c84]"
    >
      Every detail matters. Every memory deserves to shine. ♡
    </motion.p>

  </div>
</section>

      

{/* ==================== SAVORA PREMIUM PORTFOLIO ==================== */}
<section
  id="portfolio"
  className="relative overflow-hidden bg-[#fffaf8] px-6 py-28 md:px-16"
>
  <div className="mx-auto max-w-6xl">

    {/* SECTION HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16 text-center"
    >
      <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[#a64f69]">
        A Collection Of Memories
      </span>

      <h2 className="mt-5 font-serif text-4xl md:text-6xl">
        Our Creative <span className="italic text-[#a64f69]">World.</span>
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#876d73]">
        Explore our digital creations, thoughtfully designed
        to make every special moment unforgettable.
      </p>
    </motion.div>

    {/* PORTFOLIO GRID */}
    <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3">

      {/* PROJECT 01 */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -8 }}
        className="group overflow-hidden rounded-[28px] border border-[#f0dce0] bg-white shadow-sm transition duration-500 hover:shadow-xl"
      >
        <div className="relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-[#f8dce7] via-[#fff0f2] to-[#f3d5df]">
          <div className="absolute inset-5 rounded-2xl border border-white/70" />

          <div className="relative text-center transition duration-500 group-hover:scale-110">
            <Gift size={42} className="mx-auto text-[#a64f69]" />
            <p className="mt-5 font-serif text-3xl text-[#8c3d55]">
              Happy Birthday
            </p>
            <p className="mt-2 text-xs tracking-[0.3em] text-[#a64f69]">
              MADE WITH LOVE ♡
            </p>
          </div>

          <span className="absolute bottom-5 right-5 rounded-full bg-white/80 px-4 py-2 text-[10px] text-[#8c3d55]">
            BIRTHDAY EXPERIENCE
          </span>
        </div>

        <div className="p-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b47a88]">
            Project 01
          </p>

          <h3 className="mt-3 font-serif text-2xl text-[#512d39]">
            Birthday Surprise
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#876d73]">
            A personalized birthday experience with animations,
            music, memories and interactive surprises.
          </p>

          <a
            href="#contact"
            className="mt-7 flex items-center justify-between border-t border-[#f0dce0] pt-5 text-sm font-semibold text-[#a64f69]"
          >
            Request Similar Website
            <ArrowRight size={18} />
          </a>
        </div>
      </motion.div>

      {/* PROJECT 02 */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        whileHover={{ y: -8 }}
        className="group overflow-hidden rounded-[28px] border border-[#f0dce0] bg-white shadow-sm transition duration-500 hover:shadow-xl"
      >
        <div className="relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-[#ead9e8] via-[#f8eaf0] to-[#f5dce2]">
          <div className="absolute inset-5 rounded-2xl border border-white/70" />

          <div className="relative text-center transition duration-500 group-hover:scale-110">
            <Heart size={45} className="mx-auto fill-[#c17c99] text-[#a64f69]" />
            <p className="mt-5 font-serif text-3xl italic text-[#8c3d55]">
              Our Story
            </p>
            <p className="mt-2 text-xs tracking-[0.3em] text-[#a64f69]">
              FOREVER & ALWAYS
            </p>
          </div>

          <span className="absolute bottom-5 right-5 rounded-full bg-white/80 px-4 py-2 text-[10px] text-[#8c3d55]">
            ROMANTIC EXPERIENCE
          </span>
        </div>

        <div className="p-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b47a88]">
            Project 02
          </p>

          <h3 className="mt-3 font-serif text-2xl text-[#512d39]">
            Our Love Story
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#876d73]">
            A romantic digital memory book featuring couple
            photos, love letters and beautiful timelines.
          </p>

          <a
            href="#contact"
            className="mt-7 flex items-center justify-between border-t border-[#f0dce0] pt-5 text-sm font-semibold text-[#a64f69]"
          >
            Request Similar Website
            <ArrowRight size={18} />
          </a>
        </div>
      </motion.div>

      {/* PROJECT 03 */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        whileHover={{ y: -8 }}
        className="group overflow-hidden rounded-[28px] border border-[#f0dce0] bg-white shadow-sm transition duration-500 hover:shadow-xl"
      >
        <div className="relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-[#f4e6d4] via-[#fff6eb] to-[#ead8c2]">
          <div className="absolute inset-5 rounded-2xl border border-white/70" />

          <div className="relative text-center transition duration-500 group-hover:scale-110">
            <CalendarHeart size={45} className="mx-auto text-[#a57948]" />
            <p className="mt-5 font-serif text-3xl text-[#805d3b]">
              You're Invited
            </p>
            <p className="mt-2 text-xs tracking-[0.3em] text-[#a57948]">
              A SPECIAL DAY ♡
            </p>
          </div>

          <span className="absolute bottom-5 right-5 rounded-full bg-white/80 px-4 py-2 text-[10px] text-[#805d3b]">
            DIGITAL INVITATION
          </span>
        </div>

        <div className="p-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b47a88]">
            Project 03
          </p>

          <h3 className="mt-3 font-serif text-2xl text-[#512d39]">
            Elegant Invitation
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#876d73]">
            An elegant digital invitation designed to make
            every celebration feel more special.
          </p>

       
{/* LIVE DEMO + REQUEST BUTTONS */}
<div className="mt-7 space-y-4 border-t border-[#f0dce0] pt-5">

  <a
    href="https://birthday-wish-vp57.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#8c3d55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a64f69]"
  >
    View Live Demo
    <ArrowRight size={18} />
  </a>

  <a
    href="#contact"
    className="flex items-center justify-between text-sm font-semibold text-[#a64f69]"
  >
    Request Similar Website
    <ArrowRight size={18} />
  </a>

</div>

        </div>
      </motion.div>

    </div>

    {/* PORTFOLIO FOOTER */}
    <div className="mt-16 text-center">
      <p className="font-serif text-xl italic text-[#a47c84]">
        Every creation tells a beautiful story. ♡
      </p>

      <a
        href="#contact"
        className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#d8b4bb] px-8 py-4 text-sm text-[#8c3d55] transition hover:bg-[#f9e9ed]"
      >
        Create Your Own Experience
        <ArrowRight size={17} />
      </a>
    </div>

  </div>
</section>

      
{/* ==================== SAVORA PRICING SECTION ==================== */}
<section
  id="pricing"
  className="relative overflow-hidden bg-[#fbf1f2] px-6 py-28 md:px-16"
>
  <div className="mx-auto max-w-6xl">

    <div className="mb-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#a64f69]">
        Simple & Transparent
      </p>

      <h2 className="mt-5 font-serif text-4xl md:text-6xl">
        Choose Your <span className="italic text-[#a64f69]">Magic.</span>
      </h2>

      <p className="mt-5 text-sm leading-7 text-[#876d73]">
        Beautiful experiences made for every special occasion.
      </p>
    </div>

    <div className="grid gap-7 md:grid-cols-3">

      {[
        {
          name: "Essential",
          price: "2,500",
          description: "A beautiful little surprise.",
          features: [
            "Personalized birthday page",
            "Custom message",
            "Photo gallery",
            "Mobile responsive design",
            "Shareable website link",
          ],
        },
        {
          name: "Premium",
          price: "4,500",
          description: "A little more magic.",
          popular: true,
          features: [
            "Everything in Essential",
            "Beautiful animations",
            "Background music",
            "Interactive memories",
            "Custom color theme",
            "Special surprise section",
          ],
        },
        {
          name: "Signature",
          price: "7,500",
          description: "An unforgettable experience.",
          features: [
            "Everything in Premium",
            "Custom website experience",
            "Interactive mini game",
            "Advanced animations",
            "Personalized sections",
            "Priority revisions",
          ],
        },
      ].map((plan, index) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 }}
          whileHover={{ y: -8 }}
          className={`relative rounded-[30px] border p-8 ${
            plan.popular
              ? "border-[#a64f69] bg-[#8c3d55] text-white shadow-2xl shadow-[#8c3d55]/20"
              : "border-[#f0dce0] bg-white text-[#512d39]"
          }`}
        >
          {plan.popular && (
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#d7a45b] px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
              Most Popular
            </span>
          )}

          <p className={`text-xs uppercase tracking-[0.3em] ${
            plan.popular ? "text-[#f2d9df]" : "text-[#a64f69]"
          }`}>
            {plan.name}
          </p>

          <h3 className="mt-5 font-serif text-3xl">
            {plan.description}
          </h3>

          <div className="mt-8 flex items-baseline gap-1">
            <span className="text-sm">LKR</span>
            <span className="font-serif text-5xl font-bold">
              {plan.price}
            </span>
          </div>

          <div className={`my-8 h-px ${
            plan.popular ? "bg-white/20" : "bg-[#f0dce0]"
          }`} />

          <ul className="space-y-5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm">
                <span className={`font-bold ${
                  plan.popular ? "text-[#f0c58e]" : "text-[#a64f69]"
                }`}>
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className={`mt-10 block rounded-full px-6 py-4 text-center text-sm font-semibold transition hover:scale-105 ${
              plan.popular
                ? "bg-white text-[#8c3d55]"
                : "bg-[#8c3d55] text-white"
            }`}
          >
            Choose {plan.name} ♡
          </a>
        </motion.div>
      ))}

    </div>

    <p className="mt-12 text-center text-xs leading-6 text-[#a47c84]">
      Need something unique? Custom packages are available.
      Final pricing will be confirmed based on your requirements.
    </p>

  </div>
</section>


{/* ==================== ORDER NOW SECTION ==================== */}
<section
  id="order"
  className="relative overflow-hidden bg-[#fff8f8] px-6 py-24"
>
  <div className="mx-auto max-w-6xl">
    <div className="mb-14 text-center">
      <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b76e79]">
        Let's Create Something Special
      </span>

      <h2 className="mt-4 text-4xl font-bold text-[#4b2630] md:text-5xl">
        Make Your Moment <span className="text-[#b76e79]">Unforgettable</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-gray-600">
        Tell us about your special occasion. We'll create a personalized
        digital experience just for you.
      </p>
    </div>

    <div className="mx-auto max-w-3xl rounded-3xl border border-[#f0d9dc] bg-white p-6 shadow-xl shadow-[#b76e79]/10 md:p-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();

          const formData = new FormData(e.currentTarget);

          const name = formData.get("name");
          const whatsapp = formData.get("whatsapp");
          const packageName = formData.get("package");
          const occasion = formData.get("occasion");
          const date = formData.get("date");
          const details = formData.get("details");

          const message = `Hello SAVORA! 💗

I'd like to place an order.

👤 Name: ${name}
📱 WhatsApp: ${whatsapp}
🎁 Package: ${packageName}
✨ Occasion: ${occasion}
📅 Event Date: ${date || "Not decided"}

📝 Additional Details:
${details || "No additional details"}

I'm looking forward to creating something special with SAVORA!`;

          const url = `https://wa.me/94771935583?text=${encodeURIComponent(message)}`;

          window.open(url, "_blank");
          e.currentTarget.reset();
        }}
        className="space-y-6"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4b2630]">
              Your Name *
            </label>
            <input
              required
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-xl border border-[#ead5d8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4b2630]">
              WhatsApp Number *
            </label>
            <input
              required
              name="whatsapp"
              type="tel"
              placeholder="Your contact number"
              className="w-full rounded-xl border border-[#ead5d8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4b2630]">
            Select Your Package *
          </label>
          <select
            required
            name="package"
            defaultValue=""
            className="w-full rounded-xl border border-[#ead5d8] bg-white px-4 py-3 outline-none transition focus:border-[#b76e79]"
          >
            <option value="" disabled>
              Choose a package
            </option>
            <option value="Essential - LKR 2,500">
              Essential - LKR 2,500
            </option>
            <option value="Premium - LKR 4,500">
              Premium - LKR 4,500
            </option>
            <option value="Signature - LKR 7,500">
              Signature - LKR 7,500
            </option>
            <option value="Custom Package">
              Custom Package
            </option>
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4b2630]">
              Occasion *
            </label>
            <select
              required
              name="occasion"
              defaultValue=""
              className="w-full rounded-xl border border-[#ead5d8] bg-white px-4 py-3 outline-none focus:border-[#b76e79]"
            >
              <option value="" disabled>
                Select occasion
              </option>
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Wedding">Wedding</option>
              <option value="Proposal">Proposal</option>
              <option value="Digital Invitation">Digital Invitation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4b2630]">
              Event Date
            </label>
            <input
              name="date"
              type="date"
              className="w-full rounded-xl border border-[#ead5d8] px-4 py-3 outline-none focus:border-[#b76e79]"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4b2630]">
            Tell Us More About Your Idea
          </label>
          <textarea
            name="details"
            rows={4}
            placeholder="Describe your dream website, theme, colors or special requests..."
            className="w-full resize-none rounded-xl border border-[#ead5d8] px-4 py-3 outline-none transition focus:border-[#b76e79]"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-full bg-[#8f3d50] px-8 py-4 font-semibold text-white transition hover:bg-[#6f293b] hover:shadow-lg"
        >
          Send Order via WhatsApp
          <ArrowRight size={20} />
        </button>

        <p className="text-center text-xs text-gray-500">
          Your order details will be sent to SAVORA via WhatsApp.
        </p>
      </form>
    </div>
  </div>
</section>


      
{/* ==================== PREMIUM FOOTER ==================== */}
<footer className="bg-[#351b25] px-6 pb-8 pt-16 text-white">
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-3">

      {/* BRAND */}
      <div>
        <h2 className="text-3xl font-bold tracking-[0.2em] text-[#f2c6ce]">
          SAVORA.
        </h2>

        <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">
          Turning Moments Into Memories.
          We create personalized digital experiences
          for your most beautiful moments.
        </p>
      </div>

      {/* QUICK LINKS */}
      <div>
        <h3 className="mb-5 text-lg font-semibold text-[#f2c6ce]">
          Quick Links
        </h3>

        <div className="flex flex-col gap-3 text-sm text-white/65">
          <a href="#home" className="transition hover:text-white">Home</a>
          <a href="#services" className="transition hover:text-white">Services</a>
          <a href="#portfolio" className="transition hover:text-white">Our Work</a>
          <a href="#pricing" className="transition hover:text-white">Pricing</a>
          <a href="#order" className="transition hover:text-white">Order Now</a>
        </div>
      </div>

      {/* CONTACT */}
      <div>
        <h3 className="mb-5 text-lg font-semibold text-[#f2c6ce]">
          Get In Touch
        </h3>

        <p className="mb-5 text-sm leading-7 text-white/65">
          Have an idea in mind? Let's turn it into something unforgettable.
        </p>

        <a
          href="https://wa.me/94771935583"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full border border-[#d9a5af] px-6 py-3 text-sm font-semibold text-[#f2c6ce] transition hover:bg-[#d9a5af] hover:text-[#351b25]"
        >
          Chat With Us
        </a>
      </div>

    </div>

    {/* COPYRIGHT */}
    <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-xs text-white/45 md:flex-row">
     <p>© 2026 SAVORA. All rights reserved.</p>

      <p className="tracking-wider">
        Made with ♡ for your special moments.
      </p>
    </div>

  </div>
</footer>

    </main>
  );
}
