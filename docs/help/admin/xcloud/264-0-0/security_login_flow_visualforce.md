---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ba389eaf768c540a0cf44c5a465b5904a34c25dada625607d2261388d4854d
title: Create a Custom Login Flow with Visualforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_login_flow_visualforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow_visualforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4cde7220a27b2b5cfb4db18f599f4c4807d0c7680132c569978b2a1b35020cc
description: Use Visualforce and an Apex controller to create a custom login flow programmatically. With Visualforce, you have complete control over how your login page looks, behaves, and directs users after they complete the flow. You can design your login page from scratch and control every pixel of the page.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Custom Login Flow with Visualforce

Use Visualforce and an Apex controller to create a custom login flow programmatically. With Visualforce, you have complete control over how your login page looks, behaves, and directs users after they complete the flow. You can design your login page from scratch and control every pixel of the page.

Define the business process in an Apex controller of the Visualforce page. Salesforce doesn’t pass input variables to a Visualforce Page login flow, but you can access user and login context. Include one of these Apex methods.

- `Auth.SessionManagement.finishLoginFlow()` indicates that the login flow is done and redirects the user to the home page
- `Auth.SessionManagement.finishLoginFlow(startURL)` indicates that the login flow is done and redirects the user to a specific page.

The login flow runs in a restricted session. Calling a `finishLoginFlow` method removes the session restriction and gives users access to Salesforce or their Experience Cloud site. You decide when or under what condition to call the method to remove the session restriction.

Here’s an example of a Visualforce Page login flow. The user clicks a button to invoke the `finishLoginFlow` method. Specify `showHeader=”false”` for the login flow to work correctly.

```java
<apex:page showHeader="false" controller="VFLoginFlowController">
  <h1>You are in VF Login Flow</h1>
  <apex:form >
    <apex:commandButton action="{!FinishLoginFlowHome}" value="Finish and Go to Home"/>
    <apex:commandButton action="{!FinishLoginFlowStartUrl}" value="Finish and Go to StartUrl"/>
  </apex:form>
</apex:page>
```

Here’s an example of an Apex controller that defines the business process.

```java
public class VFLoginFlowController {

    public PageReference FinishLoginFlowStartUrl() {
        //do stuff
        
        //finish the login flow and send you to the startUrl (account page in this case)
        return Auth.SessionManagement.finishLoginFlow('/001');
    }


    public PageReference FinishLoginFlowHome() {
        //do stuff
        
        //finish the login flow and send you the default homepage
        return Auth.SessionManagement.finishLoginFlow();
    }
}
```

Give access to each profile that you want to associate with this Visualforce Page.

1. From Setup, enter Visualforce in the Quick Find box, then select **Visualforce Page**.
2. Next to the Visualforce page that you want to use, click **Security**.
3. From the list of available profiles, add the profiles that you want to associate with this login flow.
4. From Setup, designate the Visualforce page as a login flow, and connect the profiles to it. See [Set Up a Login Flow and Connect to Profiles](https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow_associate.htm&release=264.0.0&type=5 "After you create a flow using Flow Builder or Visualforce, designate it as a login flow and associate it with a user profile. When a user with an associated profile logs in, they go through the login flow.").