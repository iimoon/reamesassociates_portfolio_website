import React, { Suspense } from "react";
import dynamic from "next/dynamic";

import AppData from "@data/app.json";

import { getSortedTeamData } from "@library/team";
import { FaPerson } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";

import PageBanner from "@components/PageBanner";
import RecruitSection from "@components/sections/Recruit";

const TeamMasonry = dynamic(() => import("@components/TeamMasonry"), {
  ssr: false,
});

export const metadata = {
  title: {
    default: "Team",
  },
  description: AppData.settings.siteDescription,
};

async function Team() {
  const team = await getAllTeam();

  return (
    <>
      <PageBanner
        pageTitle={"Careers"}
        breadTitle={"Career"}
        bgImage={"/img/photo/12.jpg"}
      />

      {/* team */}
      <section>
        <div className="container mil-p-120-60">
          <div className="mil-background-grid mil-softened" />

          <div className="mil-left">
            <h2 className="mil-p-0-30">Be part of Our mission</h2>
            <p className="mil-text-lg mil-up mil-mb-30 mil-bold">
              We’re always on the lookout for passionate, creative minds to join
              our team. Whether you’re an intern learning the ropes or a
              professional with hands-on experience, we welcome collaborators
              who want to shape spaces that inspire.
            </p>

            <div className="mil-divider-lg"></div>

            <div className="mil-softened mil-p-90-60 mil-up">
              <div>
                <div className="role-header">
                  <h2 className="mil-bold">3d Designer</h2>
                  <button className="mil-mini-button">Apply now</button>
                </div>

                <p className=".mil-text">
                  Assist our design wing with interior layouts, mood boards, and
                  client presentations. Learn from real-world projects while
                  contributing fresh ideas
                </p>
                <div className="job-description-container">
                  <div className="job-description-pill">
                    <CiLocationOn />
                    <p className="mil-text-xs">Onsite</p>
                  </div>
                  <div className="job-description-pill">
                    <FaPerson />
                    <p className="mil-text-xs">Intern</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mil-divider-md"></div>

            <div className="mil-softened mil-p-30-60 mil-up">
              <div>
                <div className="role-header">
                  <h2 className="mil-bold">Construction Support</h2>
                  <button className="mil-mini-button">Apply now</button>
                </div>

                <p className=".mil-text">
                  Work alongside our construction team on site planning,
                  coordination, and execution. Ideal for civil/architecture
                  students eager to get field experience
                </p>
                <div className="job-description-container">
                  <div className="job-description-pill">
                    <CiLocationOn />
                    <p className="mil-text-xs">Onsite</p>
                  </div>
                  <div className="job-description-pill">
                    <FaPerson />
                    <p className="mil-text-xs">Intern</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Suspense fallback={<div>Loading...</div>}>
            {/* <TeamMasonry team={team} categories={AppData.team.categories} /> */}
          </Suspense>
        </div>
      </section>
      {/* team end */}

      <RecruitSection />
    </>
  );
}
export default Team;

async function getAllTeam() {
  const allTeam = getSortedTeamData();
  return allTeam;
}
