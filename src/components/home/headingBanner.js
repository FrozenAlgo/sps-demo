import React from "react";

const HeadingBanner = () => {
  return (
    <div className=" mx-10 md:mx-10 rounded-4xl px-4 py-10  rubik bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.1)_0%,rgba(2,7,31,1)_25%)] my-2 text-center md:px-40">
      <h4 className="text-xl font-bold text-white">
        We have an award-winning team that includes IBM-certified inventors and
        champions who have won multiple worldwide competitions.
      </h4>
      <p className="text-sm my-2 text-gray-200 font-semibold">
        As an enterprise-class innovator and solution creator with expertise
        across all phases of product design, development, deployment, security,
        operations, monitoring, and support, we have been helping our clients
        build, deploy and secure applications. Our development, quality,
        cybersecurity, training, operations, monitoring, and support teams work
        in tandem to create high-performance, secure, reliable, scalable, and
        manageable systems.
      </p>
    </div>
  );
};

export default HeadingBanner;
