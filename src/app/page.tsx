"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { CheckCircle, Database, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Prediction",
          id: "prediction",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="StockPred AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Predict Pakistan Stock Prices with AI"
      description="Utilize state-of-the-art machine learning models to forecast market movements on the Pakistan Stock Exchange with high precision."
      buttons={[
        {
          text: "Start Predicting",
          href: "#prediction",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dl6ojq",
          imageAlt: "AI Analysis Dashboard",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=wptk8v",
          imageAlt: "KSE Index Trends",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=g8zjui",
          imageAlt: "Predictive Models",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=l14rt0",
          imageAlt: "Data Analytics",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=q0skhw",
          imageAlt: "Stock Market Insight",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=432tm4",
          imageAlt: "AI Prediction Engine",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "94%",
          title: "Accuracy Rate",
          description: "Precision on test datasets.",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "50k+",
          title: "Rows Processed",
          description: "Years of historical KSE data.",
          icon: Database,
        },
        {
          id: "m3",
          value: "0.4s",
          title: "Inference Speed",
          description: "Real-time calculation latency.",
          icon: Zap,
        },
      ]}
      title="Project Impact"
      description="Our model consistently outperforms conventional technical analysis."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "RNN Prediction Engine",
          description: "Recurrent neural networks trained to identify patterns in volatility.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=r7pejg",
          imageAlt: "RNN Model",
        },
        {
          title: "Real-time Live Data",
          description: "Fetches latest market data from public APIs for accurate forecasts.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=e28fuw",
          imageAlt: "Live Feeds",
        },
        {
          title: "High Precision Accuracy",
          description: "Model validation ensures minimal error rates on price trend prediction.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dn48ml",
          imageAlt: "Metrics",
        },
      ]}
      title="Key Features"
      description="Powerful machine learning features for serious stock market analysis."
    />
  </div>

  <div id="prediction" data-section="prediction">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="one-large-right-three-stacked-left"
      useInvertedBackground={true}
      products={[
        {
          id: "pred-1",
          name: "KSE-100",
          price: "AI Analysis Tool",
          variant: "Active",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=1zqhl0",
        },
        {
          id: "pred-2",
          name: "OGDC",
          price: "Pending Data",
          variant: "Historical",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fvtcgb",
        },
        {
          id: "pred-3",
          name: "ENGRO",
          price: "Pending Data",
          variant: "Historical",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=gvsnt5",
        },
        {
          id: "pred-4",
          name: "HABIB",
          price: "Pending Data",
          variant: "Historical",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8xrmrb",
        },
        {
          id: "pred-5",
          name: "MCB",
          price: "Pending Data",
          variant: "Historical",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=pt5tp4",
        },
        {
          id: "pred-6",
          name: "HUBC",
          price: "Pending Data",
          variant: "Historical",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7f38ip",
        },
      ]}
      title="Run a Prediction"
      description="Enter a ticker symbol and let our model analyze historical patterns."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Khan",
          role: "Data Scientist",
          company: "Tech Labs",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=j3t004",
        },
        {
          id: "t2",
          name: "Ali Hassan",
          role: "Financial Analyst",
          company: "InvestCorp",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=cdandd",
        },
        {
          id: "t3",
          name: "Emily Chen",
          role: "Investor",
          company: "Private Entity",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=4gl8wq",
        },
        {
          id: "t4",
          name: "David Smith",
          role: "Senior Developer",
          company: "Fintech Pro",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=rjkca1",
        },
        {
          id: "t5",
          name: "Maria Ali",
          role: "Academic Student",
          company: "NUST University",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=pcdn7y",
        },
      ]}
      title="Community Feedback"
      description="See what other researchers and investors are saying."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Where can I download the source code?",
          content: "The source code will be provided on the final page after you contact us.",
        },
        {
          id: "q2",
          title: "Which ML models do you use?",
          content: "We use a hybrid approach featuring LSTMs and ARIMA for seasonal time-series analysis.",
        },
        {
          id: "q3",
          title: "How accurate is this model?",
          content: "While not financial advice, our back-testing achieves over 90% directional accuracy.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Learn more about our prediction model and source code."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get Access"
      title="Get the Source Code"
      description="Reach out to receive the link to the full repository and documentation for your final year project."
      buttons={[
        {
          text: "Contact Support",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="StockPred AI"
      copyrightText="© 2025 StockPred AI. All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
