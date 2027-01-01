---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c91f22fd9003cdaff50542747c72ef41921a696e26c824b74f520ca9198747b
title: Create and Activate a Cadence with Cadence Builder Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_cadences_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf24e0845f62442b78d202f95592a1444c31ebc3295ea92c97a58dd71010c67
description: Establish a repeatable process for your sales reps to work their prospects using a scheduled sequence of outreach activities with Sales Engagement cadences.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create and Activate a Cadence with Cadence Builder Classic

Establish a repeatable process for your sales reps to work their prospects using a scheduled sequence of outreach activities with Sales Engagement cadences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103535e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103535e80 ">To create cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103535e80 ">
              <p>Sales Engagement Cadence Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales Engagement Cadence Creator
                Included</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Cadence Builder Classic (v1.0) will be retired in a future release. We recommend transitioning to Cadence Builder 2.0 for any new cadences your sales team needs to create. For more information, see [Cadence Builder 1.0 Retirement](https://help.salesforce.com/s/articleView?id=001040170&type=1&language=en_US).

1. In the Sales Engagement app, choose **Cadences** from the Navigation menu.
2. From the Actions menu, choose **New**.
3. Click **Cadence Builder Classic**.
4. Enter a unique name and a description for the cadence. Click **Save**.
    
    Cadence Builder opens.
5. To add a step, click the + icon.
6. On the Add Element card, choose the category of step to add.
    
    - To add a sales step, such as a phone call, email, or custom step, click **Action**.
    - To add a call result branch step after a call step, click **Rule**.
    - To add an email engagement branch step after an email step, click **Listener**.
7. For an action step, choose the type of sales outreach to add.
    
    - Call—Name the call step. Choose a call script if you want sales reps to use a script during their conversation. The call script appears automatically when a sales rep initiates the call from their Work Queue. Create your call scripts before using them in a cadence.
    - Email—Choose whether to send the email automatically or manually. Automatic emails don’t require any action by the sales rep. For each email step, choose whether to thread the email with previous emails from the cadence. Next, name the email step.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
        
        Note When a cadence step specifies a threaded email, a Salesforce email address is added in the **BCC** field, except when emails are sent using Send Through Salesforce.
        
        Sales reps can see the BCC address in their email application’s Sent Items folder.
        
        - Choose an email template if you want sales reps to use specific language in the email. The email template appears automatically when a sales rep initiates the email from their Work Queue. Create your email templates before using them in a cadence. To perform the step, sales reps must have access to the email template. Email templates used in cadences must have a blank Related Entity Type value and can only use merge fields for Sender, Recipient, or Organization.
        - When reps send manual emails to leads and contacts, they can schedule the emails so that they arrive at an optimal time.
        - Use the Start This Step field on action steps to separate automated email steps by at least 24 hours.
    - LinkedIn Step—Choose either an InMail step or a Connection Request step. For an InMail step, you can choose an email template to use for the InMail. The template appears when the sales rep begins the step. To perform the step, sales reps must have access to the email template.
    - Custom Step—Name the step. A custom step can be anything you want your sales reps do on a schedule. For example, send a text message, LinkedIn InMail, or Facebook message, plan a meeting, or send a brochure.
    
    Sales reps see the name that you enter for each sales step in their Work Queue.
    
    For a call results branch step, click **Call Result**. When sales reps perform the preceding call step, the Call Result field stores the result automatically. Then choose the Call Result value to look for. When you create a branch step, a Yes and a No path appear. The cadence follows the Yes path when the call outcome matches the value you chose. Otherwise the cadence follows the No path.
    
    For an email engagement branch step, click **Email Open** or **Email Link Click**. Specify how long to wait for the prospect to engage, and whether to advance the cadence when the engagement occurs or only after the time expires. When you create a branch step, a Yes and a No path appear. The cadence follows the Yes path when prospect engages in the way you listen for. Otherwise the cadence follows the No path. You can't add consecutive email engagement branch steps between an automated email step and another automated email step on a no branch.
    
    A branch step can’t be the last step.
8. To indicate how much time you want to pass between each step, use the Start This Step field on each action step.
    
    In Summer '23, when editing cadences, the Cadence Builder prompts you to replace wait steps with the Start This Step field in the next step. You can’t save changes to cadences containing wait steps. In Winter '24, remaining wait steps will be automatically converted to hours in the Start This Step field on the action steps that follow each wait step. If you prefer, you can edit the Start This Step field to use days.
9. When you finish adding the details for a step, click **Save**.
10. Add more steps as needed for your sales outreach plan.
    
    The maximum number of steps is 100.
11. To send prospects to another cadence when they finish this one, click the **End** step. Turn on **Exit to linked cadence**, and then choose an active cadence. To see a preview of the linked cadence, click the ![The Preview icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/bi_icon_preview_dashboard.png) icon.
    
    For example, use linking to put prospects through one cadence when they’re fresh, and a different cadence if they don’t convert. If a target has a related opportunity, it stays with them in the linked cadence.
12. To remove prospects automatically from the cadence based on the results of calls or emails, click **Cadence Rules**. Then enable the exit criteria that make sense for your business.
13. When you’re finished adding steps and are ready to start assigning prospects to the cadence, click **Activate**.
    
    If you leave Cadence Builder without activating, you can continue editing later by clicking **Modify Steps** on the cadence detail page.

- **[Add a Flow Automation to a Cadence Builder Classic Step](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_create_add_flow_to_step.htm&release=264.0.0&type=5)**  
    You can execute a flow each time a rep completes a cadence step by adding a flow to the cadence step in Cadence Builder Classic. For example, you can update a contact owner, lead path, or opportunity stage.
- **[Use a Screen Flow as a Cadence Builder Classic Step](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_create_screen_flow_step.htm&release=264.0.0&type=5)**  
    In Cadence Builder Classic, you can specify a screen flow as a cadence step. Use screen flow steps to let reps create a case, event, or task or to perform another action. The screen flow runs when the sales rep initiates the step for a target from their Work Queue or the Sales Engagement component on target records. Use the Cadence Step Flow process type to create screen flows for cadence steps, or use the included flow templates.

#### See Also

- [Add Prospects to a Cadence](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_add_targets.htm&release=264.0.0&type=5 "Take prospective buyers through a scheduled sales outreach sequence by adding them to a cadence.")
- [Adding Automation to Sales Engagement](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_auto_add_targets_parent.htm&release=264.0.0&type=5 "Save time and improve consistency by adding automation to your Sales Engagement activities. Choose from a range of automation tools and templates that fit a variety of automation use cases, such as automated actions, cadence screen flows, and cadence autolaunched flows. You can also use platform automation tools such as Flow Builder, Apex, and APIs to automate how cadences work with leads, contacts, and person accounts.")
- [Remove Prospects from a Sales Engagement Cadence](https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_remove_targets.htm&release=264.0.0&type=5 "If you no longer want to target a prospect or you want to add them to a different cadence, remove them from their current cadence. You can remove one or all prospects from a cadence.")
- [Create an Email Template in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_create_a_template.htm&release=264.0.0&type=5 "Use email templates to save time and standardize email that you or others in your organization send. Templates you create are automatically private, but you can make them available for use by others in your organization.")