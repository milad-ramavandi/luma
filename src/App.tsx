import Blogs from "./components/blogs";
import CaseStudy from "./components/case-study";
import Comments from "./components/comments";
import Features from "./components/features";
import FeaturesGuide from "./components/features-guide";
import Footer from "./components/footer";
import Header from "./components/header";
import PartnerDigital from "./components/partner-digital";

const App = () => {
  return (
    <div
      className={`max-w-[1440px] mx-auto text-white overflow-hidden py-[50px]`}
    >
      <Header />
      <Features />
      <FeaturesGuide/>
      <CaseStudy/>
      <PartnerDigital/>
      <Comments/>
      <Blogs/>
      <Footer/>
    </div>
  );
};

export default App;
