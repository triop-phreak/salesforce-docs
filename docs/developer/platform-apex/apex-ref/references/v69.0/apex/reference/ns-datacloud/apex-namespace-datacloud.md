---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ded4fa8914de440df655bdbab83b926e513f8943d60a2a8689ab1d957014fc9
title: Datacloud Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datacloud/apex-namespace-datacloud.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-datacloud.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a419d8a65c629e33e8319e5d9c030d9ccbc8e41535b20d5c14ce8efbeed17a0
products:
  - Salesforce Platform
---

# Datacloud Namespace

The `Datacloud` namespace provides classes and methods for retrieving information about duplicate rules. Duplicate rules let you control whether and when users can save duplicate records within Salesforce.

The `Datacloud` namespace is related to the Duplicate Management feature. For more information, see [Manage Duplicate Records](https://help.salesforce.com/s/articleView?id=sales.managing_duplicates_overview.htm&type=5) in *Salesforce Help* and [Duplicate Management](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management) in Trailhead. The `Datacloud` namespace isn’t related to the Salesforce Data Cloud product. See [Data Cloud](https://www.salesforce.com/products/data/).

The following are the classes in the `Datacloud` namespace.

-   **[AdditionalInformationMap Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/additionalinformationmap/apex-class-datacloud-additionalinformationmap.md#additionalinformationmap-class)**  


    Represents other information, if any, about matched records.

-   **[DuplicateResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class)**  


    Represents the details of a duplicate rule that detected duplicate records and information about those duplicate records.

-   **[FieldDiff Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/fielddiff/apex-class-datacloud-fielddiff.md#fielddiff-class)**  


    Represents the name of a matching rule field and how the values of the field compare for the duplicate and its matching record.

-   **[FindDuplicates Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/findduplicates/apex-class-datacloud-findduplicates.md#findduplicates-class)**  


    Performs rule-based searches for duplicate records. The input is an array of sObjects. Each sObject represents a record you want to find duplicates of. The output identifies the detected duplicates for each input sObject based on active duplicate rules for the given object.

-   **[FindDuplicatesByIds Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/findduplicatesbyids/apex-class-datacloud-findduplicatesbyids.md#findduplicatesbyids-class)**  


    Performs rule-based searches for duplicate records. The input is an array of IDs. Each ID specifies records to search for duplicates among. The duplicates are detected based on the active duplicate rules applicable to the object type corresponding to the input IDs.

-   **[FindDuplicatesResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/findduplicatesresult/apex-class-datacloud-findduplicatesresult.md#findduplicatesresult-class)**  


    Output for rule-based searches for duplicate records. `FindDuplicatesResult` contains results of detecting duplicates using instances of `FindDuplicates` or `FindDuplicatesByIds` classes.

-   **[MatchRecord Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/matchrecord/apex-class-datacloud-matchrecord.md#matchrecord-class)**  


    Represents a duplicate record detected by a matching rule.

-   **[MatchResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datacloud/matchresult/apex-class-datacloud-matchresult.md#matchresult-class)**  


    Represents the duplicate results for a matching rule.


