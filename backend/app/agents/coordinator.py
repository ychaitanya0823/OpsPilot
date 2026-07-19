from typing import Dict


class CoordinatorAgent:

    def decide_agents(
        self,
        has_log: bool,
        has_image: bool,
        has_api: bool
    ) -> Dict:

        agents = []

        if has_log:
            agents.append("Log Analysis Agent")

        if has_image:
            agents.append("Vision Agent")

        if has_api:
            agents.append("API Analysis Agent")

        agents.append("Root Cause Agent")

        return {
            "agents": agents,
            "status": "Coordinator Completed"
        }