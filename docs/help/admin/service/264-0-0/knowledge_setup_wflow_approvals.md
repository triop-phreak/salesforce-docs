---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dc984608d7360ed20e370136594ed2c5b68674ba185a923bd851b9e5199591c
title: Workflow and Approvals for Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_setup_wflow_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_setup_wflow_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7861b938fd254b4db7eefe20495ba26ed52ccfa0f3e8f9b89c22ef29d7a88c36
description: Creating processes where Knowledge experts review, validate, and approve articles for publication is critical to creating a trustworthy knowledge base. Implementing approval processes with Salesforce Knowledge gives you more control over the content and publication of your articles.
products:
  - Service Cloud
release: "264"
---
# Workflow and Approvals for Articles

Creating processes where Knowledge experts review, validate, and approve articles for publication is critical to creating a trustworthy knowledge base. Implementing approval processes with Salesforce Knowledge gives you more control over the content and publication of your articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167384e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167384e56 ">To view workflow rules and approval processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167384e56 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167384e56 ">To create or change workflow rules and approval processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167384e56 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Creating workflow rules and approval processes lets your organization automate many of the tasks involved with managing its knowledge base. When implementing Salesforce Knowledge, you can create workflow rules and approval processes for some or all the article types used by your organization.

Workflow rules let you create email alerts, update fields, or send outbound API messages when an article meets certain criteria. For example, you could create a workflow rule that sends an email alert to the article owner when a new article is created from a case. Article type workflow doesn't support tasks.

Approval processes automate the approval of articles. When implemented with Salesforce Knowledge, approval processes give you more control over the content of your articles and the process used to approve them. For example, you can create a process that requires legal and management teams to approve articles containing sensitive information.

Tasks aren't available for article type workflow rules.

1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules** to access the workflow rules list page.
2. On the workflow rules list page, click **New Rule**.
3. Select the article type from the Select object dropdown list.
4. Click **Next**.
5. Enter a rule name. Optionally, enter a description for the rule.
6. Select the evaluation criteria, and choose how criteria are met.
7. Enter criteria for the rule.
8. Click **Save & Next**.
9. Click **Add Workflow Action**, select the type of action for the rule, and enter the information required by the action.
10. Click **Save**.
11. Optionally, add a time-dependent workflow action by clicking **Add Time Trigger**. Provide time trigger information, and then click **Save**.
12. Click **Done**.
13. From Setup, enter Approval Processes in the Quick Find box, then select **Approval Processes**.
14. Choose the Approval Process Wizard. Two wizards are available to help you through the approval setup process. Choose the one that meets your requirement the best.
15. Provide a name, unique name, and description for the process.
16. Specify criteria for entering the process.
    
    For example, you can specify that an article published on a public site requires approval: Visible on public site equals True.
17. Specify approvers for the process.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d167384e255-option" id="d167384e259">Let the submitter choose the approver manually. (default)</th><td style="vertical-align:top;" headers="d167384e255-desc d167384e259">Prompts the user to select the next approver.</td></tr><tr class=""><th style="vertical-align:top;" headers="d167384e255-option" id="d167384e268">Automatically assign an approver using a standard or custom hierarchy field.</th><td style="vertical-align:top;" headers="d167384e255-desc d167384e268">Assigns the approval request to the user in the field displayed next to this option. You select this field when you configure the approval process.</td></tr><tr class=""><th style="vertical-align:top;" headers="d167384e255-option" id="d167384e277">Automatically assign to a queue.</th><td style="vertical-align:top;" headers="d167384e255-desc d167384e277">Available only for objects that support queues. Assigns approval requests to a queue.</td></tr><tr class=""><th style="vertical-align:top;" headers="d167384e255-option" id="d167384e286">Automatically assign to approver(s).</th><td style="vertical-align:top;" headers="d167384e255-desc d167384e286">Assigns the approval request to one or more specific users, specific queues, or users related to the submitted record. You can add up to 25 per step.</td></tr></tbody></table>
18. Select the email template that the process uses to notify approvers.
    
    When an approval process assigns an approval request to a user, Salesforce automatically sends the user an approval request email. The email contains a link to the approval page in Salesforce, where the support rep can approve or reject the request and add comments.
19. Configure the approval request page layout.
    
    The approver approves or rejects the article from this page. You can add as many fields to this page as you think your support reps require to reasonably assess an article's content. For example, you could choose to include a summary of the article's content, the product discussed, and the author's name.
20. Specify which users are allowed to submit articles for approval.
    
    For example, for articles that require editing before approval, you could create a public group containing editors, and then specify that only members of that group can submit articles for approval.
21. Activate the approval process.

Keep the following in mind when creating approval processes for article types.

- You need to be a Knowledge user in order to publish an article as part of the approval process.
- Adding an approval process to an article type lets your organization ensure that the required reviewers approve the article before it's published, as long as it’s not already scheduled. Articles scheduled for publication before being sent for approval are published regardless of the approval status. When an approval process is enabled for an article's article type, the Approval History related list displays on the article details page.
- When creating an approval process, change the final approval action to “Unlock the record for editing” to allow support reps to publish the article.
- Articles aren't published automatically at the end of an approval process. Support reps must click **Publish...** to make the article available in the publishing channels.
- When an approval process is associated with an article type, support reps with the “Manage Articles” permission could see both the **Publish...** and the **Submit for Approval** buttons on an article's detail page. (Permissions and article actions determine which buttons they see.) These support reps can publish an article without submitting it for approval. To prevent this scenario from affecting many users, assign the “Publish Articles” article action to a limited group of users instead of giving it to all users with the “Manage Articles” permission. Ensure that the users with direct publishing capability know which articles need approval before publication.
- In Salesforce Classic, if you don't have the "Manage Articles" permission, you don't see draft articles. However, you can still approve draft articles by going to the Knowledge approval page.
- Workflow rules and approval processes apply to the “Draft to Publication” portion of the article publishing cycle. Workflow rules aren’t available for archiving. Approval processes aren’t available for translation or archiving.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note When an article is published from the edit page, the article is first saved and then published. Workflow rules apply to the saved draft article but not the published article.
- A user who only has read access to an article type can publish a draft article of that type if there is an approval process associated to the article type and the approval process is complete but the article has not been published.

- **[Create Workflow Actions for Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_actions_create.htm&release=264.0.0&type=5)**  
    Knowledge actions are templates that link a workflow action to an article type. When knowledge actions are enabled, you can use them to link article types to specific workflow article actions, such as publishing. For example, if you want each FAQ to publish as a new version when it completes the approval process, you can create a knowledge action that links an FAQ article to the **Publish as New** action. Then, when you create an approval process for FAQs, select the new Knowledge action.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")