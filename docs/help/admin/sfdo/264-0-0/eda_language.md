---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb857d6caf399a002b8ae4860bb793867218c8a1349cd2ff3356eab6a29a7ff
title: Language
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_language.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17da032ca0489d3f29c323b14736642b7a5c582a2e271218072798fad11a2a6a
description: Language represents a language spoken at your institution.
products:
  - Education
release: "264"
---
# Language

Language represents a language spoken at your institution.

- **[Sample Uses for Language](https://help.salesforce.com/s/articleView?id=sfdo.eda_language.htm&release=264.0.0&type=5)**  
    Your institution might track the languages spoken by students and faculty, languages Courses are taught in, or languages that students are learning.
- **[Configure Language](https://help.salesforce.com/s/articleView?id=sfdo.eda_language.htm&release=264.0.0&type=5)**  
    Consider these configuration changes, depending on your use of Language in Education Data Architecture.
- **[Create Language Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_language.htm&release=264.0.0&type=5)**  
    Create Language records for every language recognized by your school. All of the languages you enter are available from the Language lookup field that you can add to your page layouts.

## Sample Uses for Language

Your institution might track the languages spoken by students and faculty, languages Courses are taught in, or languages that students are learning.

- University—Track languages offered as Courses at your institution.
- International university—Track languages spoken by faculty, especially if courses are taught in multiple countries or in populations with more than one dominant language.
- K-12—Track the preferred language of students’ households or guardians.

## Configure Language

Consider these configuration changes, depending on your use of Language in Education Data Architecture.

- To track the language a course is taught in, add a Language lookup field to the Course Offering page layout.
- To track the language used in a household, add a Language lookup field to the Household Account page layout.

For more information, see [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm) and [Add a Lookup Field to a Page Layout](https://help.salesforce.com/s/articleview?id=sfdo.k12_add_lookup_field.htm) .

## Create Language Records

Create Language records for every language recognized by your school. All of the languages you enter are available from the Language lookup field that you can add to your page layouts.

1. Go to the Languages tab and click **New**. If you don't see the tab, from the App Launcher, find and select **Languages**, and click **New**.
2. On the New Language page, enter the name of a language and click **Save & New**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As a next step, create Contact Language records to relate a Language with its speakers. See [Contact Language](https://help.salesforce.com/s/articleview?id=sfdo.eda_contact_language.htm).