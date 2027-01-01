---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9370a3ce18d58fa82876db15edd64806bbf64a06ef53805965e8e1fd64f2c35
title: Grant Users Access to the Finish Processing Census Rating Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_grant_users_access_to_the_finish_processing_census_rating_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_grant_users_access_to_the_finish_processing_census_rating_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 247e8327c94837632c9fcfd7e3eee7796fef2a21de048e8193dedff3db96facc
description: To perform large group rating processes, users must have access to the Finish Processing Census Rating flow.
products:
  - Insurance
release: "264"
---
# Grant Users Access to the Finish Processing Census Rating Flow

To perform large group rating processes, users must have access to the Finish Processing Census Rating flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Use the dropdown menu to edit access to the flow you created in [Configure the Finish Processing Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_finish_processing_census_rating_flow.htm&release=264.0.0&type=5 "Use this flow to finish processing a rating batch job, update the rating request status, and send a status notification.").
3. Select **Override default behavior and restrict access to enabled profiles or permission sets**.
4. From the Available Profiles list, select the profiles of the users who use the large group rating processes and add them to the Enabled Profiles list.
5. Save your changes.
    
    SEE ALSO
    
    [Manage Flow Access](https://help.salesforce.com/s/articleview?id=platform.ls_provide_flow_access_to_profiles.htm&type=5)