---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 334de363cd5372110597c5fc1f9642faff82eac4d7cd0c647c24d69baff731c1
title: Application Screening with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_application_screening_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_application_screening_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b58bab79c8efe4b4d281e121702018b6502acccbceb1c5bbc86087bdfb774475
description: Help recruiters and HR specialists efficiently screen job applications using an agent that provides them with a quick summary of each application. They can then share the shortlisted applications with hiring managers for further assessment.
products:
  - Public Sector
release: "264"
---
# Application Screening with Agentforce

Help recruiters and HR specialists efficiently screen job applications using an agent that provides them with a quick summary of each application. They can then share the shortlisted applications with hiring managers for further assessment.

Create an agent with the prebuilt Application Screening subagent that helps recruiters complete these tasks:

Screen resumes faster

Using the agent-generated application summary, recruiters can quickly understand the applicant qualifications and assess their fit against job requirements. The agent stores the summary in a field on the application form for future reference.

Collaborate with hiring managers effectively

Recruiters can seamlessly share shortlisted applications with hiring managers for subsequent interviews and reviews.

By automating routine tasks, the agent assists recruiters to focus on strategic decisions and engage with the most promising candidates, ultimately accelerating the hiring process and quickly identifying top candidates.

The agent creates a structured summary of an applicant’s data using the application form, which includes these key sections:

- Applicant Overview: A concise summary of the applicant's name, applied position, application date, and the current status.
- Applicant Info: Details such as full name, current role, calculated years of experience, key skills, and certifications.
- Work Experience: List of roles from the most recent to the oldest, detailing key contributions, duration, job highlights, and whether it’s a current role or not.
- Summary of Qualifications: Includes details about:
    - Education
    - Examinations
    - Certifications
    - Competencies
- Assessments and Evaluations: Details on each evaluation of the candidate, including its nature and received feedback.
- Vetting: Information about the action plan name and outcome, employment, education, criminal background, reference, and other job-specific checks.

- **[Application Screening Subagents and Actions](https://help.salesforce.com/s/articleView?id=ind.psc_application_screening_agent_topic_and_actions.htm&release=264.0.0&type=5)**  
    Public Sector includes a subagent for application screening and related agent actions and flows. Add the subagent to your agent to assist recruiters with application screening and sharing.
- **[Configure Prerequisites for Application Screening with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_application_screening_with_agentforce.htm&release=264.0.0&type=5)**  
    Before you set up the agent to assist recruiters with application screening, complete these prerequisites.
- **[Set Up the Recruiter Agent for Application Screening](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_recruiter_agent_for_application_screening.htm&release=264.0.0&type=5)**  
    Create an Agentforce Employee Agent and add the Application Screening subagent to it. Create and assign a permission set to give recruiters access to the agent.
- **[Summarize and Share Application Forms](https://help.salesforce.com/s/articleView?id=ind.psc_summarize_and_share_application_forms.htm&release=264.0.0&type=5)**  
    Review application forms to shortlist candidates for a job position. Share the application form with hiring managers for further screening and evaluation.