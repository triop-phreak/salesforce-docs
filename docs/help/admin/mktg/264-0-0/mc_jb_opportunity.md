---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825c30aeb8abdb54105ef14af9196d956c86c07d7cbb8e23e008d4b8e9443943
title: Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e80c4e27dfdbb397651afe94dd1932ad92593aa80cb7042a18bae450cacb49d
description: Use the Opportunity activity to create an opportunity record in the Sales and Service Cloud. Marketing Cloud Engagement contact attributes can be used to populate fields on the opportunity record. Or populate each record with fixed values you choose.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Opportunity

Use the Opportunity activity to create an opportunity record in the Sales and Service Cloud. Marketing Cloud Engagement contact attributes can be used to populate fields on the opportunity record. Or populate each record with fixed values you choose.

Use this activity these use cases:

- Create an opportunity
- Tell Journey Builder who is in the opportunity contact role
- Associate the opportunity to a contact or lead Identify the campaign that is the source of the opportunity

1. Drag the Opportunity activity from the canvas activities pane onto the canvas.
2. Hover over the Opportunity activity icon on the canvas.
3. To rename the activity, click **Opportunity**.
4. Click **Configure**.
5. Use the Add Details page to populate fields that contains identical values on each record. The fields shown correspond to fields in a Sales and Service Cloud opportunity record.
    
    Use this step to add details each opportunity has in common. Each option populates a field on the opportunity record in the Sales and Service Cloud. Additionally, choose whether an Opportunity Contact Role is created for the Engagement contacts that reach this activity on this step.
    
    For example, if the Opportunity created for each Engagement contact that reaches this activity is in the Prospecting stage, set that value using the Stage dropdown menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Variables based on Engagement attributes can be used in the Opportunity Name. The attribute value is then filled in when the opportunity is created.
6. To add Engagement attributes in the Opportunity Name, click **Format Text**.
7. Click **Done**.
    
    If no fields in the new opportunity record are populated with these values—or if all values on each record are distinct, or mapped on the next step—skip the previous steps.
8. Select **Create an Opportunity Contact Role** if the Engagement contact reaching this activity becomes the Opportunity Contact. If no match is found in the Sales and Service Cloud for the contact ID, the Opportunity Contact Role isn’t populated.
9. Use the campaign mapper to search for and select the campaign that is the source of the opportunity.
10. Select a mapping option: Additional Fields or Opportunity Contact Role.
    1. To map Engagement attributes to populate opportunity record fields, select Additional Fields.
    2. To find the Engagement attribute field that contains a value that can be used to populate fields in this role, select Opportunity Contact Role. Alternately, click Set Fixed Values to set a value that is the same in each opportunity record created.
        
        For example, if each Opportunity Contact is placed in the Influencer role, click Set Fixed Values and select Influencer in the Role field.
    3. Click **Apply**.
11. When mapping Additional fields, click an attribute group in the Marketing Cloud Engagement column to locate a specific attribute. Hover over the name of the data extension to view the path.
12. After locating the attribute, drag it onto the Sales and Service Cloud field it populates. Sales and Service Cloud fields are populated by the options selected on Step 1 and are shown on Step 2.
13. Alternately, click Set Fixed Values to apply the same attribute values to each new opportunity record that is created. To type in a value, click a field shown on this page.
14. Click **Next**.
15. Click **Done**.