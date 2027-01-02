---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb6490a9a128fd43583df575ab671802628c7090106b348c3d336857475802e8
title: NotificationAction Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/notificationaction/apex-interface-reports-notificationaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-reports-notificationaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47ccaef43d4b86239d09f940eea40faa231f2dde74310a563091044e382a3cce
products:
  - Salesforce Platform
---

# NotificationAction Interface

Implement this interface to trigger a custom Apex class when the conditions for a report notification are met.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

Report notifications for reports that users have subscribed to can trigger a custom Apex class, which must implement the `Reports.NotificationAction` interface. The `execute` method in this interface receives a `NotificationActionContext` object as a parameter, which contains information about the report instance and the conditions that must be met for a notification to be triggered.

-   **[NotificationAction Methods](#notificationaction-methods)**  

-   **[NotificationAction Example Implementation](#notificationaction-example-implementation)**  


## NotificationAction Methods

The following are methods for `NotificationAction`.

-   **[execute(context)](#executecontext)**  


    Executes the custom Apex action specified in the `context` parameter of the context object, `NotificationActionContext`. The object contains information about the report instance and the conditions that must be met for a notification to be triggered. The method executes whenever the specified conditions are met.


### execute(context)

Executes the custom Apex action specified in the `context` parameter of the context object, `NotificationActionContext`. The object contains information about the report instance and the conditions that must be met for a notification to be triggered. The method executes whenever the specified conditions are met.

#### Signature

`public void execute(Reports.NotificationActionContext context)`



#### Parameters

-   **_context_**:

    Type: [Reports.NotificationActionContext](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationactioncontext/apex-class-reports-notificationactioncontext.md#notificationactioncontext-class)


#### Return Value

Type: Void

## NotificationAction Example Implementation

This is an example implementation of the `Reports.NotificationAction` interface.


```apex
public with sharing class AlertOwners implements Reports.NotificationAction {

    public void execute(Reports.NotificationActionContext context) {
        Reports.ReportResults results = context.getReportInstance().getReportResults();
        for(Reports.GroupingValue g: results.getGroupingsDown().getGroupings()) {
            FeedItem t = new FeedItem();
            t.ParentId = (Id)g.getValue();
            t.Body = 'This record needs attention. Please view the report.';
            t.Title = 'Needs Attention: '+ results.getReportMetadata().getName();
            t.LinkUrl = '/' + results.getReportMetadata().getId();
            insert as user t;
        }
    }
}

```





