interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Ustad Mohayare",
  location: "Nairobi, Kenya",
  goals: ["Become a full-stack developer", "Build real web apps", "Get a tech job"],
  githubUrl: "https://github.com/ustadmohayare-wq"
};

function introduce(member: CohortMember): string {
  return `Karibu! My name is ${member.name} from ${member.location}. My goal is to ${member.goals[0]}.`;
}

console.log(introduce(me));// Week 0 submission
