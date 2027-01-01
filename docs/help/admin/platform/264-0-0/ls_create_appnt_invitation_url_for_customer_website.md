---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94ff55f521ee8f6c6026a3f15a7514044b693f8fb3b4b64ea6d9f47c73e070c
title: Generate an Appointment Invitation URL for a Customer Website
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_appnt_invitation_url_for_customer_website.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_appnt_invitation_url_for_customer_website.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd57e9088fff9a79159856d49724ac90fcf883b198b8fabb64c26738341c1444
description: You can generate an appointment invitation URL that directly opens within a customer portal via Lightning Out.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Generate an Appointment Invitation URL for a Customer Website

You can generate an appointment invitation URL that directly opens within a customer portal via Lightning Out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The invitation URL includes two components: invitation URL prefix and invitation key. The invitation key is auto-generated. You can specify the invitation URL prefix in the [Select Service Appointment Time](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_appt_time.htm&release=264.0.0&type=5 "Enables users to select a service appointment time.") flow screen component.

![Invitation URL prefix attribute in flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_invitation_URL_prefix_attribute.png)

For an invitation URL to open in a customer’s portal via Lightning Out, specify the customer website URL in the InvitationURLPrefix flow variable. After you specify the prefix in the flow and activate the flow, follow the steps in [Generate an Appointment Invitation URL](https://help.salesforce.com/s/articleView?id=platform.ls_generate_appnt_invitation_url.htm&release=264.0.0&type=5 "Generate appointment invitation URLs to share with your customers. Customers can use appointment invitation URLs to quickly book an appointment.").

To add the Generate Appointment Invitation flow to a website, follow the steps in [Add the Inbound New Guest Appointment Flow to a Website](https://help.salesforce.com/s/articleView?id=platform.ls_expose_flow_on_website.htm&release=264.0.0&type=5 "Add a Lightning Out-dependency app to your company website (external website) to give your unauthenticated users access to the Inbound New Guest Appointment flow."). Ensure that you change the flow to the Generate Appointment Invitation flow and then pass the invitationKey parameter.

Here's a sample JavaScript code to load and activate the lightningOutGuest app on your webpage.

```
<script>
    $Lightning.use("runtime_appointmentbooking:lightningOutGuest",    // name of the Lightning app
        function() {
            $Lightning.createComponent(
                "lightning:flow", // top-level component of your app
                { },                
                "lightningLocator",   // the DOM location to insert the component
                function(component) { // callback when component is created and active on the page
                    var inputVariables = [
                                    {
                                        name : 'invitationKey',
                                        type : 'String',
                                        value : new URLSearchParams(window.location.search).get('invitationKey')
                                    }
                    ];       
                    component.startFlow('Invitation_Booking',inputVariables);
                }
            );
        }, 'https://YourSiteDomain/SiteURL/'  // Community endpoint
    );
</script>
```