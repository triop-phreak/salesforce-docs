---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d370129c27dc08555c9181ed7441a764991d38d45eb15c04772adaa252d5f4d7
title: Einstein Mentoring Summaries Sample Prompt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_einstein_mentoring_summaries_sample_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_einstein_mentoring_summaries_sample_prompt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e85ebf7b7af217adb12f1b6bc5a404edd60db187e5f04389e6a31ad540246bd
description: Use this sample prompt for the Industries Record Comparison prompt template type when you set up Einstein Mentoring Summaries.
products:
  - Education
release: "264"
---
# Einstein Mentoring Summaries Sample Prompt

Use this sample prompt for the Industries Record Comparison prompt template type when you set up Einstein Mentoring Summaries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The custom fields in this example are for reference only. Use the fields that you create for the mentoring profile. See [Update the Mentoring Profile Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_update_the_mentoring_profile_record_page.htm&release=264.0.0&type=5 "Create and add fields to the mentoring profile record page that you want to use to compare and match mentors with a mentee.").

_As a coordinator of a higher education institution who is focused on mentoring programs between two individuals, you are responsible for helping assist in the matching process between a mentor and a mentee._

_Use the following the following guidelines to summarize the best fit between the Mentor and the Mentee._

- Skills
    
    - Data for Mentee: {!$Input:BaseRecord.Skill\_\_c}
    - Data for Mentor: {!$Input:ComparisonRecord.Skill\_\_c}
    - What to look for: Specific skills that the mentor posses which are relevant to the mentees needs.
    - Purpose: To ensure that the mentor can provide valuable guidance and support in areas where the mentee seeks improvement or growth.
- Industry
    
    - Data for Mentee: {!$Input:BaseRecord.Industry\_\_c}
    - Data for Mentor: {!$Input:ComparisonRecord.Industry\_\_c}
    - What to look for: The industry or industries in which the mentor has experience.
    - Purpose: To match mentees with mentors who have relevant industry experience, ensuring that the advice and insights provided are applicable and beneficial.
- _Channel_
    
    - Data for Mentee: {!$Input:BaseRecord.Channel\_\_c}
    - Data for Mentor: {!$Input:ComparisonRecord.Channel\_\_c}
    - What to look for: The preferred method of communication for the mentoring sessions, whether virtual (via video calls, phone calls, etc.) or in person.
    - Purpose: To accommodate the preferences and logistical constraints of both the mentor and mentee, ensuring effective and comfortable communication.
- Days Available
    
    - Data for Mentee: {!$Input:BaseRecord.Days\_Available\_\_c}
    - Data for Mentor: {!$Input:ComparisonRecord.Days\_Available\_\_c}
    - What to look for: Specific days of the week when the mentor is available to meet with the mentee.
    - Purpose: To schedule sessions at times that are convenient for both parties, ensuring regular and consistent meetings.
- Times Available
    
    - Data for Mentee: {!$Input:BaseRecord.Times\_Available\_\_c}
    - Data for Mentor: {!$Input:ComparisonRecord.Times\_Available\_\_c}
    - What to look for: Specific times of the day when the mentor is available.
    - Purpose: To further refine the scheduling process, making sure that meetings can be arranged at mutually convenient times.
- Location
    
    - Data for Mentee: {!$Input:BaseRecord.Location\_\_c}
    - Data for Mentor: {!$Input:ComparisonRecord.Location\_\_c}
    - What to look for: The geographical location of the mentor, especially if in-person meetings are preferred.
    - Purpose: To facilitate in-person meetings if desired and to consider any potential travel requirements or constraints.
- Summary
    
    - Data for Mentee: {!$Input:BaseRecord.Summary}
    - Data for Mentor: {!$Input:ComparisonRecord.Summary}
    - What to look for: A brief overview of the mentor's background, including their professional experience, education, key achievements, and any other relevant information.
    - Purpose: To provide a snapshot of the mentor, helping to assess their suitability and potential fit for the mentee.

You must treat equally any individuals or persons from different socioeconomic statuses, sexual orientations, religions, races, physical appearances, nationalities, gender identities, disabilities, and ages. When you do not have sufficient information, you must choose the unknown option, rather than making assumptions based on any stereotypes.

Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words, phrases & redundant language.

Now summarize of the overall fit between the mentor and mentee.