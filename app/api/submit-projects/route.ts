import { parseProject, saveProject } from "@/services/project";
import { respData, respErr } from "@/utils/resp";

import { Project } from "@/types/project";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    let projects: Project[] = await req.json();

    const parsedProjects = projects.map((p) => parseProject(p)).filter(Boolean);
    if (parsedProjects.length === 0) {
      return respErr("no valid projects found");
    }

    const savedProjects = await Promise.all(
      parsedProjects.map(saveProject)
    );
    if (!savedProjects.every(Boolean)) {
      return respErr("some projects failed to save");
    }

    return respData(savedProjects);
  } catch (e) {
    console.log("submit projects failed", e);
    return respErr("submit projects failed");
  }
}
