---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77dee0d2eaa724c055088bce7b1bd6e7280da3c19cb50cfc8becf72736f85096
title: Enable Customer Service Incident Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/incident_mgmt_enable_incident_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.incident_mgmt_enable_incident_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff7abda605ce0b1d948e09f4bdd89f5a133a203a6e0bec7338e32b8a97beb231
description: Turn on Customer Service Incident Management in a few steps and let your service time start to track, diagnose, and prevent service interruptions from reoccurring—all within Salesforce.
products:
  - Service Cloud
release: "264"
---
# Enable Customer Service Incident Management

Turn on Customer Service Incident Management in a few steps and let your service time start to track, diagnose, and prevent service interruptions from reoccurring—all within Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Turn on Customer Service Incident Management in an existing Salesforce org. When Customer Service Incident Management is on, you can view more information about the new objects—Problem, Incident, and Change Request—from the Object Manager. You can turn off the feature from the Customer Service Incident Management setup page. Salesforce doesn’t delete any of your data when you disable Customer Service Incident Management, and all of its associated objects are also disabled.

1. From Setup, in the Quick Find box, enter Customer Service Incident Management, and then click **Customer Service Incident Management**.
2. Turn on Customer Service Incident Management.

If the Customer Service Incident Management objects aren’t visible to your users, the user profile object tabs can sometimes be hidden. To give users access to the Customer Service Incident Management objects, turn on their permission at the profile level.

1. From Setup, in the Quick Find box, enter Profile, and then click **Profiles**.
2. Select the profile that you want to be able to access Customer Service Incident Management objects.
3. Click **Edit**.
4. In the Standard Object Permissions section, find the Incidents, Problems, or Change Requests object, and give the user profile access to the object. Users need at least Edit permissions to be able to see and edit Customer Service Incident Management records.
5. Under Tab Settings, select **Default On**.
6. Save your changes.
7. Repeat steps 4 through 6 for the other two Customer Service Incident Management objects.
8. Repeat steps 1 through 8 for other user profiles as needed.