---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4c356486f6081642c97452c08eee049a99217fa2d85db65f808d121e5792c7b
title: Translate Your Dynamic Application Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 858b98ea2e2c3a7d25dd44b6e394a142942c663ff02cfce130583eaa199dcff9
description: Show applicants a dynamic application in their preferred language without maintaining a separate configuration for each language. Build one application and translate its picklist values, records, and OmniStudio forms.
products:
  - Education
release: "264"
---
# Translate Your Dynamic Application Data

Show applicants a dynamic application in their preferred language without maintaining a separate configuration for each language. Build one application and translate its picklist values, records, and OmniStudio forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To enable Translation Workbench, create and save Lightning pages, and create custom labels: | Customize Application |
| To create or override a custom label translation: | Manage Translation **OR** View Setup and Configuration and designation as a translator |
| To access the objects that support the Translations Related List component and to create application render method records: | Education Cloud Full Access |

When an applicant opens your Experience Cloud site, the system checks the applicant's locale setting and shows a translated value where one exists. If no translation exists for a field, the system shows the original value.

A dynamic application has three translatable areas, and each one uses a different setup path:

- **Picklist values** such as an application task status. Translate these in Translation Workbench.
- **Record fields** such as a learning program name or an application stage name and description. Translate these directly on a record page or in bulk with Translation Workbench.
- **OmniStudio forms** such as the OmniScript or FlexCard that a task uses to render. Translate these by building a multi-language version of the form with custom labels.

- **[Prepare Your Environment for Translation](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5)**  
    Enable Translation Workbench, activate languages, and add them to your Experience Cloud site before you translate values in your dynamic application.
- **[Translate Application Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5)**  
    Translate picklist values on applications and application tasks by using Translation Workbench.
- **[Translate Application Records](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5)**  
    Provide translations for applicant-facing records such as learning programs.
- **[Translate Application OmniStudio Forms](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5)**  
    Translate the OmniStudio forms that applicants interact with for application tasks.

## Prepare Your Environment for Translation

Enable Translation Workbench, activate languages, and add them to your Experience Cloud site before you translate values in your dynamic application.

### Required Editions

 
| User Permissions Needed |   |
| --- | --- |
| To enable Translation Workbench: | Customize Application |

1. Enable Translation Workbench and add the languages to support.
    
    See [Enable or Disable Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&type=5&language=en_US).
2. Activate each language for standard users.
    
    By default, translations for a language aren't visible to standard users until you activate the language.
    
    1. From Setup, in the Quick Find box, find and select **Translation Language Settings**.
    2. Click **Edit** next to the language that you added.
    3. Select **Active**.
    4. Click **Save**.
        
        Standard users see translated values only when their personal Language setting matches an active language.
3. Turn on Data Translation.
    
    See [Enable Data Translation](https://help.salesforce.com/s/articleView?id=platform.data_translation_enable.htm&type=5&language=en_US).
4. Add the languages to support to your Experience Cloud site.
    1. From Setup, in the Quick Find box, find and select **All Sites** under Digital Experiences.
    2. Open your site in Experience Builder.
    3. In the Settings menu, click **Languages**.
    4. Add each language.
        
        This step pulls in the translated values for standard labels on the site. If you skip this step, standard labels on the site appear in English even after you complete the other translation setup. If you override a standard field label with your own text, such as a custom name for the close date field, the system doesn't translate that overridden text.
5. Complete your application setup.
    
    For example, create stage definitions, render methods, and timelines before you translate any values in the application.

## Translate Application Picklist Values

Translate picklist values on applications and application tasks by using Translation Workbench.

Before you begin, [prepare your environment for translation](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5 "Enable Translation Workbench, activate languages, and add them to your Experience Cloud site before you translate values in your dynamic application.").

In your Experience Cloud site, applicants see values in their preferred language. In Salesforce, users see values in their selected language everywhere the field appears, including:

- Record detail pages
- List views and search results
- Reports and dashboards
- Application detail and list view components, for fields that support translation

Keep these translation behaviors in mind:

- Salesforce shows translations based on the Language selected in a user's personal settings.
- If a translation exists and the corresponding language is Active, the user sees the translated text. If not, Salesforce defaults to the original value.
- When a user selects a translated value and saves, Salesforce stores the original value in the database. Storing the original value ensures data consistency across global teams.

1. From Setup, in the Quick Find box, find and select **Translate** under Translation Workbench.
2. In the Language dropdown, select the language to provide translations for.
3. In the Setup Component dropdown, select **Picklist Value**.
4. In the Object dropdown, select an object.
    
    These objects include picklist fields that render on applications.
    
     
    | Object | Picklist Field |
    | --- | --- |
    | Application Decision | Application Decision, Applicant Decision, Study Mode. These values don't appear in the standard application experience. Translate them only if you reference them in a custom build. |
    | Application Timeline | Application Category |
    | Individual Application | All translatable picklist fields on the object |
    | Individual Application Task | Status |
    | Learning Program | Academic Level |
    | Learning | Academic Level |
5. Enter the translated value for each picklist value.
6. Save your changes.

## Translate Application Records

Provide translations for applicant-facing records such as learning programs.

Before you begin:

- [Prepare your environment for translation](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5 "Enable Translation Workbench, activate languages, and add them to your Experience Cloud site before you translate values in your dynamic application.").
- If you translate custom fields, enable data translation for each custom field in Data Translation Settings. Data Translation Settings lists the custom fields separately for each object. See [Enable Data Translation for Custom Fields](https://help.salesforce.com/s/articleView?id=platform.data_translation_enable_custom_fields.htm&type=5&language=en_US).
- If you translate application stage names and descriptions, give users who manage translations access to the Application Stage Definition Extension object, and give portal users read access to the Name Translation and Description Translation fields on the Application Stage Definition object. See [Create Permission Sets for Applicants and External Reviewers](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_permission_sets_to_applicants_and_reviewers.htm&release=264.0.0&type=5 "Create and assign permission sets for applicants and external reviewers.").

While Salesforce automatically translates name and description fields, you can also translate custom text, text area, long text area, rich text area, and URL fields after you enable them for translation.

### Add the Translations Related List Component to a Record Page

Enable translations on record pages by adding the Translations Related List component to a tab on each supported object's page layout. The component isn't included by default.

### Required Editions

 
| User Permissions Needed |   |
| --- | --- |
| To create and save Lightning pages in Lightning App Builder: | Customize Application |
| To access the objects that support the Translations Related List component: | Education Cloud Full Access |

The Translations Related List component is a Lightning component that you add to a record page like any other component. It isn't a standard related list.

These objects support the Translations Related List component.

- Academic Term
- Academic Credential
- Academic Session
- Academic Year
- Application Stage Definition Extension
- Benefit
- Benefit Type
- Course Offering
- Learning
- Learning Achievement
- Learning Course
- Learning Pathway Template
- Learning Program
- Learning Program Plan
- Learning Program Plan Requirement
- Program
- Pulse Check Template
- Success Team

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Application stage definitions don't support the Translations Related List component. To translate a stage's name and description, create an Application Stage Definition Extension record for it and follow these steps to add the Translations Related List component to the Application Stage Definition Extension record page. Application Stage Definition Extension records appear when you turn on Data Translation.

1. Open a record for the object to translate.
2. From the Setup menu on the record page, select **Edit Page**.
3. Click the Tabs component on the page.
    
    The Tabs component includes the Related and Details tabs.
4. In the configuration page, add a new tab with a custom label.
5. Enter Translations for the custom label.
6. In the Components panel, search for **Translations Related List**, and drag the component onto the new tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note The Translations Related List component appears in the Components panel only after you turn on Data Translation.
7. Save the page and, when prompted, click **Activate**.
8. Click **Assign as Org Default**, and then click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If you save the page without activating it, the previously active page stays live and the Translations Related List component doesn't appear for users.
9. Open a record, and on the Translations tab, use the Translations Related List component to add the translated name and description for each language that you support.

### Translate Records in Bulk with Translation Workbench

To translate many records at once, export the values from Translation Workbench, translate them, and import them.

1. In Translation Workbench, export your metadata or data from the supported object that you want to translate.
    
    See [Export Data Translation Files](https://help.salesforce.com/s/articleView?id=platform.workbench_export_data.htm&type=5&language=en_US).
2. Translate the exported values into your supported languages.
    
    See [Work with Translation Files](https://help.salesforce.com/s/articleView?id=platform.translation_file_description.htm&type=5&language=en_US).
3. Import the translated values into Salesforce.
    
    See [Import Translated Files](https://help.salesforce.com/s/articleView?id=platform.workbench_import.htm&type=5&language=en_US).

## Translate Application OmniStudio Forms

Translate the OmniStudio forms that applicants interact with for application tasks.

### Required Editions

Before you begin, [prepare your environment for translation](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5 "Enable Translation Workbench, activate languages, and add them to your Experience Cloud site before you translate values in your dynamic application.").

 
| User Permissions Needed |   |
| --- | --- |
| To create, edit, or delete custom labels: | Customize Application |
| To create or override a custom label translation: | Manage Translation **OR** View Setup and Configuration and designation as a translator |
| To create application render method records: | Education Cloud Full Access |

On a dynamic application, each stage includes a task such as a document upload task that opens a form built as an OmniScript or FlexCard. An Application Render Method record on the stage points to the form that the task renders. For more about how stages use these forms, see [Set Up Your Application Stages](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5 "Create application stage definition records to represent the different stages of your application, and copy and use Education Cloud Omniscripts and Flexcards to collect and show applicant information.").

Translating a form requires building a multi-language version of the form and pointing the render method to it.

### Translate Application OmniScripts

When a stage renders as an OmniScript, translate it by creating custom labels for its user-facing text, converting the OmniScript to Multi-Language, and pointing the stage's Application Render Method record to it.

For more about multi-language OmniScripts, see [Create Multi-Language OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_omniscripts_20695.htm&type=5&language=en_US).

1. Create custom labels for your OmniScript.
    1. From Setup, in the Quick Find box, find and select **Custom Labels**.
    2. Create a label for each user-facing label in your OmniScript.
    3. Add a translation for each language that you support.
2. Open your OmniScript, and set **Language** to **Multi-Language** in the OmniScript Properties panel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If your OmniScript contains nested OmniScripts, convert or clone every parent and nested OmniScript to Multi-Language. You can't mix a Multi-Language parent with an English-only nested OmniScript.
3. Set each element's Label property to the API name of its matching custom label.
4. To make the translated OmniScript render on the application, create an Application Render Method record for the corresponding stage.
5. Set Method Type to **OmniScript**.
6. Set Method Record to the parent OmniScript that you set to Multi-Language.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Create only one Application Render Method record per stage, not one per language.

### Translate Application FlexCards

When a stage renders as a FlexCard instead of an OmniScript, translate it by creating custom labels for its user-facing text, enabling multi-language support on the FlexCard, and pointing the stage's Application Render Method record to it.

1. Create custom labels for your FlexCard.
    1. From Setup, in the Quick Find box, find and select **Custom Labels**.
    2. Create a label for each user-facing label in your FlexCard.
    3. Add a translation for each language that you support.
2. In FlexCard Designer, click **Setup**, and select **Support multi-language**.
3. In a supported element's Label field, enter {Label.customLabelName}, replacing customLabelName with your custom label's API name.
4. To make the translated FlexCard render on the application, create an Application Render Method record for the corresponding stage.
5. Set Method Type to **FlexCard**.
6. Set Method Record to the FlexCard that you enabled for multi-language.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Create only one Application Render Method record per stage, not one per language.