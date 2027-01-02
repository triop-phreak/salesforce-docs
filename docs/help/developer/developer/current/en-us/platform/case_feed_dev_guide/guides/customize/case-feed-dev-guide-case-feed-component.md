---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e58882cb0a49e315006ab84af2c264e62773b8fd7ba2c7fd96d1a115742b1380
title: Replicating a Standard Case Feed Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/case_feed_dev_guide/guides/customize/case-feed-dev-guide-case-feed-component.md
canonical_url: https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/case-feed-dev-guide-case-feed-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39f789bedced5d079e655101cea9f6e6341c83fd3b94c13b162d842663b0a697
products:
  - Salesforce Platform
---

# Replicating a Standard Case Feed Page

The `support:CaseFeed` component includes all of the elements of the standard Case Feed page:

-   Email, Portal, Log a Call, and Case Note actions
-   Case activity feed
-   Feed filters
-   Highlights panel
-   Case following icon
-   Case followers list
-   Layout, print, and help links

## `support:CaseFeed` Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`caseId`|id|ID of the case record to display in Case Feed.|Yes|26.0||
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |26.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |26.0|global|

## Use Case

National Foods is a food service company supplying restaurants and corporate cafeterias throughout the United States. National’s support operations includes both call center agents who work primarily on desktop computers and field agents who work mainly on mobile devices. The company wanted a simplified Case Feed page that would be easy for its field agents to use, and also wanted to give its call center agents access to the full Case Feed functionality.

National used the `support:CaseFeed` component to recreate the standard Case Feed page for its call center agents working on desktops, and created a custom page for its field agents working on mobile devices.

![Case Feed standard page](https://developer.salesforce.com/media/case-feed/case_feed_standard_page_example.png "Standard Case Feed page created with support:CaseFeed")

## Code Sample

```visualforce
<apex:page standardController="Case"
    extensions="CasePageSelectorExtension" showHeader="true" sidebar="false">
    <apex:dynamicComponent componentValue="{!casePage}"/>
</apex:page>
```

The following sample shows an Apex class containing a controller extension to be used with the Visualforce page above.

```apex
public class CasePageSelectorExtension {
    boolean isFieldAgent;
    String caseId;
    
    public CasePageSelectorExtension(ApexPages.StandardController controller) {
        List<UserRole> roles = [SELECT Id FROM UserRole WHERE Name = 'FieldAgent'];
        isFieldAgent = !roles.isEmpty() && UserInfo.getUserRoleId() == roles[0].Id;
        caseId = controller.getRecord().id;
    }

    public Component.Apex.OutputPanel getCasePage() {
        Component.Apex.OutputPanel panel = new Component.Apex.OutputPanel();
        if (isFieldAgent) {
            Component.Apex.Detail detail = new Component.Apex.Detail();
            detail.subject = caseId;
            panel.childComponents.add(detail);
        } else {
            Component.Support.CaseFeed caseFeed = new Component.Support.CaseFeed();
            caseFeed.caseId = caseId;
            panel.childComponents.add(caseFeed);
        }
        return panel;
    }      
}
```

