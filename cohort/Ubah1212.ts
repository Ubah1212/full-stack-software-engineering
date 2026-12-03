
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ubah",
  location: "Garissa, Kenya",
  goals: [
    "Master JavaScript and TypeScript",
    "Become a professional full-stack software engineer",
    "Build real-world web applications",
    "Develop problem-solving skills",
    "Collaborate with developers worldwide"
  ],
  githubUrl: "https://github.com/Ubah1212"
};

function introduce(member: CohortMember): string {
  return `Hello! My name is ${member.name}, from ${member.location}. My goals are to ${member.goals.join(", ")}. My GitHub profile is ${member.githubUrl}.`;
}

console.log(introduce(member));
