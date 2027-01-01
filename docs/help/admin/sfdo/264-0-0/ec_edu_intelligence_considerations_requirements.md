---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 489ffa9b638adf4c7bca38e40812782f582a690b2464771e96f07c2ce106a839
title: Education Intelligence Considerations and Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_edu_intelligence_considerations_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_edu_intelligence_considerations_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bb8e3cf133fc209fb4c9b6cb6e978b0347eb1d98a686bf31780e90544a4de10
description: Use the information in this section to make sure that you set up your org correctly for the installation. To support your installation and visualizations, review the requirements for your org data, Data 360, and Tableau Next.
products:
  - Education
release: "264"
---
# Education Intelligence Considerations and Requirements

Use the information in this section to make sure that you set up your org correctly for the installation. To support your installation and visualizations, review the requirements for your org data, Data 360, and Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Data 360, and Tableau Next</td></tr></tbody></table>

## License and Permission Requirements

All users require Tableau Next and Data 360 licenses, and an appropriate Tableau Next permission set and its required Data 360 permission set. See [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5&language=en_US).

To set up Tableau Next and install Education Intelligence, admin users need the Education Cloud Full Access, Data Cloud Architect, and Tableau Unmetered Admin or Tableau Next Admin permission sets.

## Requirements for Education Intelligence

Education Cloud Org Requirements

- Education Cloud is enabled.
- Education Cloud apps are enabled. For example, Student Success, Academic Operations, and Advanced Academic Operations are the required apps for the Course Operations dashboard and Student Success visualizations and metrics.
- The Education Cloud Full Access permission set has an assigned data space to deploy the Education Cloud data streams to.
- Education Cloud records are populated. For example, to provide data for Course Operations and Student Success, make sure that these records have the correct data.
    - Academic Year
    - Academic Session
    - Academic Term
    - Learning
    - Learning Course
    - Course Offering
    - Learner Profile
    - Academic Term Enrollment
    - Course Offering Participant and its related Academic Term Enrollment
    - Course Offering Participant Results

Data 360 Requirements

- Data 360 for Education Cloud is enabled.
- C360 semantic model is installed.
- To view dashboards, visualizations, and metrics, you need to map the associated data model objects (DMOs) and refresh data streams. For example, to view the Course Operations dashboard and Student Success visualizations and metrics, deploy the Academic Operations and Student Success data stream bundles or map related DMOs and refresh data streams.

Tableau Next Requirements

- Tableau Next is enabled.

**SEE ALSO**

- [Set Up Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_education_cloud_2.htm&release=264.0.0&type=5 "Use the guided setup to turn on Education Cloud for your org, and then configure apps and features. Make sure that you assign the Education Cloud Full Access permission set to yourself, as the admin.")
- [Data 360 for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_cloud.htm&release=264.0.0&type=5 "Connect, organize, and unify large volumes of disparate student data and educational data by using the power of Data 360. Then use that data to deliver insights across the complete educational journey of a learner from prospect to engaged alumnus.")
- [Admin: Set Up Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5&language=en_US)