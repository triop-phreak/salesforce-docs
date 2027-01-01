---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18034e503d7772eba80e554ead36a773f161ee7a9d94d28e9948c697e0e12326
title: Considerations for Candidate Sourcing with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_considerations_for_candidate_sourcing_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_candidate_sourcing_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c52615a455a54bfd29f71cc0fcbf46034b9e617d567479d55c10bfc4277723
description: Learn about some key factors that affect the Recruiter agent’s performance in candidate sourcing.
products:
  - Public Sector
release: "264"
---
# Considerations for Candidate Sourcing with Agentforce

Learn about some key factors that affect the Recruiter agent’s performance in candidate sourcing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The agent helps recruiters efficiently build a pipeline of qualified candidates. Recruiters remain responsible for identifying the best candidates for a role.

- The Email Candidate Leads flow uses the Send Email flow action to send outreach emails to candidates. Each licensed org can send single emails to a maximum of 5,000 external email addresses, or recipients, per day. A day is based on Greenwich Mean Time (GMT). After you’ve sent 5,000 external emails in a day, the agent can’t send the outreach emails to candidates until the next day. See [Flow Core Action: Send Email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&language=en_US).
- The Create Candidate Leads flow generates leads using the format: <Recruitment posting> <Firstname> <Lastname>. To change this format, customize the flow.
- If the Create Candidate Leads flow finds more than 20000 leads, it creates them asynchronously. The recruiter receives an email after all the leads are created.
- If a recruiter clicks Send Email before the lead creation job finishes, Salesforce creates all the leads, but sends emails only to the leads created so far.ß
- When using the Candidate Sourcing subagent:
    - The Standard Lead Duplicate Rule prevents the Create Candidate Leads flow from creating more than one lead record with the same email address. As a result, a qualified applicant from the past can be treated as a potential candidate for the role advertised in only one recruitment posting at a time. To remove this limitation, make one of these changes to the duplicate rule.
        
        - Edit the Standard Lead Duplicate Rule and turn off the Alert operation on create.
        - Deactivate the duplicate rule after you verify that turning off the check doesn’t affect any of your workflows.
        - Create a custom rule that matches the First Name, Last Name, Email, and Title field values to identify a duplicate lead record.
        
        See [Standard Lead Duplicate Rule](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_standard_lead_rule.htm&language=en_US).
    - Recruiters can ask the agent to get application forms that are relevant to the role in a recruitment posting, and from a particular stage in the recruitment process. By default, the Candidate Sourcing subagent instructs the agent to consider these values as valid stages for an application form.
        
        - New
        - Details Validated
        - Evaluation Complete
        - Vetting Complete
        - Rejected
        - Approved
        - Offered
        
        To use the prebuilt functionality, configure these picklist values for the Stage field on the Application Form object. If your recruitment process has a different set of stages, make sure that you customize the subagent instructions and update the list of valid stages.
        
        See [Add Picklist Values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&language=en_US) and [Edit a Standard Subagent in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_edit.htm&type=5&language=en_US).
    - The Get Relevant Application Forms flow includes constants to limit the number of recruitment requisitions and application forms retrieved, and the number of application forms returned. Here are the default values of these constants.
        - MaximumNumberOfRecordsToStore: limits the number of recruitment requisitions retrieved to 15.
        - TotalApplicationFormsLimit: limits the number of application forms retrieved to 2000.
        - RelevantApplicationFormsReturnLimit: limits the number of application forms returned by the flow to 50.

#### See Also

- [Considerations for Agentforce for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_agentforce_for_public_sector_solutions.htm&release=264.0.0&type=5 "Before creating an agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.")