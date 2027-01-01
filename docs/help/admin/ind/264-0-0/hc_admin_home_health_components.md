---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ad722a611646e586c7daca72615791f4f36c83bc250926767d81671e66c559
title: The Home Health User Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 127dae341a2c27a07d89e26806b6e4a56d9257ae81da493dc19b09f52604da48
description: Home Health includes an app and three lightning components that your schedulers can use. Your care resources in the field have access to Home Health in the Field Service mobile app.
products:
  - Health
release: "264"
---
# The Home Health User Interface

Home Health includes an app and three lightning components that your schedulers can use. Your care resources in the field have access to Home Health in the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

## Home Health App

The Home Health app helps your schedulers easily navigate through the tabs they commonly use. The app navigation menu contains a fe default tabs but you can tabs such as Accounts, Service Resources, and Service Appointments. You also have a utility bar with the **History** and **Notes** utility items.

## Home Health Visits

Home Health Visits is a lightning component that you can add to person account and service resource record pages. The component shows your users the list of visits scheduled for the patient or service resource that they’re viewing.

On person account record pages, the component displays a **New Home Visit** button that your schedulers can use to schedule new visits for a patient.

On Service Resource record pages, the component displays the **Assign Manually** and **Auto-Assign** buttons for the scheduler to reassign visits to a different service resource.

## Home Health Authorization

Home Health Authorizations is a lightning component that you can add to person account record pages. The component shows your users the list of service requests a patient has for home healthcare services and the data related to the requests. For instance, it shows you the number of recommended, authorized, and denied visits for each of the patient’s service requests.

## Patient Preferences for Home Health

Patient Preferences for Home Health is a lightning component that lets your users view and add preferences that the patient has for the home healthcare services they receive. The component groups preferences into three broad categories–Care Service Preferences, Care Resource Preferences, and Timing Preferences. Each category gets its own section.

In the Care Service Preferences section, users can define the preferences patients have for the different services that your organization offers. By default, there’s a General Preferences subsection where users define the patient’s global preferences. In addition to this subsection, you can add more subsections for each type of service your organization provides. To add more subsections, use the Care Service Type field to select Work Type records and click **Add**. The different preference types users see in these subsections depend on the skill types you define for your org.

In the Care Resource Preferences section, users can define the preferences patients have for the personnel they receive services from. Users can select resources the patient wants, resources the patient would prefer, and resources the patient wants to avoid for their home healthcare services.

In the Timing Preferences section, users can specify the days and hours that a patient is open to scheduling visits for. These preferences are represented using Operating Hours records. A patient can only have one active operating hours record associated with them at a time.

- **[Set Up the Home Health Visits Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visits_component.htm&release=264.0.0&type=5)**  
    Place the Home Health Visits Lightning component on the Person Account record pages. The component is available on the Service Resource record page by default.
- **[Set Up the Home Health Authorization Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_authorization_component.htm&release=264.0.0&type=5)**  
    Place the Home Health Authorization lightning component on person account record pages.
- **[Set Up the Patient Preferences for Home Health Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_preferences_component.htm&release=264.0.0&type=5)**  
    Place the Patient Preferences for Home Health lightning component on person account record pages.
- **[Set Up the Home Health Quote Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quote_component.htm&release=264.0.0&type=5)**  
    Place the Home Health Quote Lightning component on the Person Account record pages. Care coordinators can then create quotes, and schedulers can schedule home visits for approved quotes.
- **[Set Up the Home Health Budget Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_component.htm&release=264.0.0&type=5)**  
    Place the Home Health Budget Lightning component on the Person Account record page. Care coordinators can then review the quotes and benefits, calculate the final budget, and send the budget document for patient approval.