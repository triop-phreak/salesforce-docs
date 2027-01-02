---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 862881b4ef4aeaa78e2afd17c7ffa13ca6b922cdfcf4c10d6c08ad0eeb0ebb0f
title: NotificationActionContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/notificationactioncontext/apex-class-reports-notificationactioncontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-notificationactioncontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cac9ac5391c63f2de24cc69859c1979fbca150e19ba793f6a1e4d8b86c85bbb
products:
  - Salesforce Platform
---

# NotificationActionContext Class

Contains information about the report instance and condition threshold for a report notification.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[NotificationActionContext Constructors](#notificationactioncontext-constructors)**  

-   **[NotificationActionContext Methods](#notificationactioncontext-methods)**  


## NotificationActionContext Constructors

The following are constructors for `NotificationActionContext`.

-   **[NotificationActionContext(reportInstance, thresholdInformation)](#notificationactioncontextreportinstance-thresholdinformation)**  


    Creates a new instance of the `Reports.NotificationActionContext` class using the specified parameters.


### NotificationActionContext(reportInstance, thresholdInformation)

Creates a new instance of the `Reports.NotificationActionContext` class using the specified parameters.

#### Signature

`public NotificationActionContext(Reports.ReportInstance reportInstance, Reports.ThresholdInformation thresholdInformation)`



#### Parameters

-   **_reportInstance_**:

    Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

    An instance of a report.

-   **_thresholdInformation_**:

    Type: [Reports.ThresholdInformation](https://developer.salesforce.com/docs/platform/apex-ref/references/thresholdinformation/apex-class-reports-thresholdinformation.md#thresholdinformation-class)

    The evaluated conditions for the notification.


## NotificationActionContext Methods

The following are methods for `NotificationActionContext`.

-   **[getReportInstance()](#getreportinstance)**  


    Returns the report instance associated with the notification.

-   **[getThresholdInformation()](#getthresholdinformation)**  


    Returns the threshold information associated with the notification.


### getReportInstance()

Returns the report instance associated with the notification.

#### Signature

`public Reports.ReportInstance getReportInstance()`



#### Return Value

Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

### getThresholdInformation()

Returns the threshold information associated with the notification.

#### Signature

`public Reports.ThresholdInformation getThresholdInformation()`



#### Return Value

Type: [Reports.ThresholdInformation](https://developer.salesforce.com/docs/platform/apex-ref/references/thresholdinformation/apex-class-reports-thresholdinformation.md#thresholdinformation-class)

