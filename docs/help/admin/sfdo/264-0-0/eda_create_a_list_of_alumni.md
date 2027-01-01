---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97647d1fe5728315a2f17691b275dd4651d59015793fbd44dbac9085e9b74888
title: Create a List of Alumni
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_create_a_list_of_alumni.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28ad0d00c8b9d3693b07a7f28ba21f5d7463ce9215210f840379630a8ec44400
description: In this common use case doc, we'll show you how to identify alumni who meet certain criteria.
products:
  - Education
release: "264"
---
# Create a List of Alumni

In this common use case doc, we'll show you how to identify alumni who meet certain criteria.

- **[Introduction](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5)**  
    In this article, we walk you through a use case about connecting with your school's former football (the kind with hands, not feet) athletes.
- **[Football Alumni Data: Affiliations](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5)**  
    Let's get back to basics first.
- **[Create a Contact & Accounts Report](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5)**  
    Let's create our report using a standard Salesforce report, Contacts & Accounts.
- **[Create a Cross Filter for Football Affiliations](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5)**  
    The out-of-the-box report gives us Contacts with Accounts.
- **[Narrow Results to Alumni Only](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5)**  
    To narrow our list to alumni only, we simply edit the cross filter to add one more criteria.
- **[Post Script . . .](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_alumni.htm&release=264.0.0&type=5)**  
    On the eve of the publication of this article, we learned that our dear friend and colleague, Dave Perry, passed away suddenly.

## Introduction

In this article, we walk you through a use case about connecting with your school's former football (the kind with hands, not feet) athletes.

We're kicking off a team fundraiser to coincide with the season's home opener, which is just a few weeks from now. We'll identify alumni who are likely supporters, based on their past participation in our beloved football team (go Panthers!). See how the head coach uses Salesforce and the Education Data Architecture (EDA) to drum up support for the team.

What you're looking for:

- A list of alumni
- Who were affiliated with the football team

To arrive at our list, we'll briefly review the use of Accounts and Affiliations in the data architecture. Then we'll set up cross filters on a Contacts & Accounts report to filter for our alumni.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)

Important The explanations and data analyses we provide in this article assume that you're already familiar with the various components of EDA . If you haven't done so already, read through all of the [EDA documentation](https://help.salesforce.com/s/articleview?id=sfdo.education_data_architecture.htm) related to building your architecture before you move on.

## Football Alumni Data: Affiliations

Let's get back to basics first.

EDA represents students as _Contacts_, and organizations (such as academic departments, sports organizations, and even the university itself) as _Accounts_. An Account is connected to a Contact through an _Affiliation_. For example, this type of connection tells you that a student is an athlete on the swim team.

On the student's Contact record, the summary of Affiliated Accounts looks something like this:

![Student Lucy Snow's Contact record shows her swim team affiliation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/alumni_list_contact_rec.png)

Affiliations are a powerful organizing concept and are central to this use case. You're about to see how the Panthers' coach uses affiliations and Salesforce reports to create the list of football alumni. If you want to follow along, you'll need to first create some sample data in your org for current students, alumni, and their affiliations with the football team. For maximum efficiency, we recommend creating records in this order.

1. If you previously created sample data for the [Create a List of Current Students](https://help.salesforce.com/s/articleView?id=sfdo.eda_create_a_list_of_current_students.htm&release=264.0.0&type=5 "In this common use case doc, we'll show you how to create a list of the students at your college or university who meet certain criteria.") use case, you can reuse those student records. If not, create a half dozen Contact records to represent current students (you just need first and last names), and then continue with the steps here.
2. Create another half dozen Contact records to represent alumni. You just need first and last names. If you want to see Contacts' addresses and email addresses in the resulting report—which you'd of course want for an actual fundraising campaign—you can also fill out those fields for a more realistic experience. You'll get the gist even if you don't.
3. Create an Account record to represent the football team. Choose the **Sports Organization** record type.
4. For at least a few of the current students, create an Affiliated Account record with Organization as the football team and Status as Current.
5. For at least half of the alumni, create an Affiliated Account record with Organization as the football team and Status as Alumni.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)
    
    Note In the real world, you would likely also set the Role field to Athlete, so that you could later filter on this field to distinguish athletes from other types of team affiliations (such as coaching staff or mascots). In this use case, to save you a few clicks, we assume that Contact records that have the football team affiliation are either current or former team athletes.

Setting up this sample data is optional. If you'd rather skip the data entry, now's a great time to take a seat in the bleachers, get cozy under your stadium blanket, and spectate while our head coach gets to work identifying alumni.

## Create a Contact & Accounts Report

Let's create our report using a standard Salesforce report, Contacts & Accounts.

1. Click the Reports tab. (If you don't see the Reports tab, from ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/app_launcher_grey.png), find and select **Reports**.)
2. Click **New Report**.
3. Expand the Accounts & Contacts folder and select the Contacts & Accounts report type.
4. Click **Create**.
    
    ![The report preview shows address information for each contact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/alumni_list_report_preview.png)
    
    As you can see from the preview, this report works well for our purposes. It's already set up with address and other contact information that we'll need for a fundraising campaign.

## Create a Cross Filter for Football Affiliations

The out-of-the-box report gives us Contacts with Accounts.

We're interested in EDA\-specific Affiliated Accounts, because we're honing in on our alumni's affiliations with the football team. Adding a Cross Filter lets us narrow the list from all Contacts to our football-faithful Contacts.

1. In the new, unsaved report, click the Filters drop down menu, and add a new Cross Filter.
    
    ![Select Cross Filter in the Filters drop down menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/alumni_list_add_filters.png)
2. Set the new Cross Filter to Contacts with Affiliated Accounts.
3. Click **Add Affiliated Accounts Filter**, and add the following filters:
    - Affiliation Type equals `Sports Organization`
    - Organization equals `Football Team`
4. Click **OK**. Check your filtered results in the Preview pane. Only footballers should display.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)
    
    Note Make sure that the report options under Filters aren't restricting your data. For example, make sure that the Show menu is set to All accounts, and the Contact: Created Date date range is set to All Time, so that your report includes all possible results, regardless of who created the records, or when.

The report shows all students who have a football affiliation, which includes past, present, and even future students (our head coach recruits high school students and transfer students to maintain a healthy pipeline of Panther prospects). For our upcoming fundraising campaign, we want to contact alumni only. So, let's narrow the results further.

## Narrow Results to Alumni Only

To narrow our list to alumni only, we simply edit the cross filter to add one more criteria.

1. Hover over the cross filter that you just created, and click **Edit**.
    
    ![Hover over the cross filter to show the Edit option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/alumni_list_x_filter_edit_link.png)
2. Click Add Affiliated Accounts Filter, and add the following filter:
    - Status equals `Alumni`
3. Click **OK**.
4. Check your filtered results in the Preview pane. Now, only the football alumni should display. Way to go, Coach! This report gives us exactly the alumni data that we want. Just a few more yards to go before we're in the end zone.
5. Click **Save**. Save it with a name like “Football Team Alumni” and a description to make it easy to find in a Reports folder.
6. Click **Save**. You can return to this report over and over again, and it will update automatically with any data you add or edit.
7. Click **Run Report**.

All done. The Panthers coach has earned some high fives for creating this football alumni report. (In this example, there are four such alumni.) Coach even made it look easy.

![Report with alumni names and addresses.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/alumni_list_report.png)

With this report in hand, Coach heads off to enlist the team's help with stuffing envelopes for the fundraising campaign. As you can see, EDA is key to another well-funded season for the Panthers, and key to cultivating connections with your alumni community.

## Post Script . . .

On the eve of the publication of this article, we learned that our dear friend and colleague, Dave Perry, passed away suddenly.

Dave was not only instrumental in helping us develop these use cases, but as the Technical Architect for EDA was instrumental in the development of the architecture itself. Dave was a lover of higher ed, a lover of Salesforce, and a lover of how the two together could help make the world a better place. We would like to dedicate this use case series to Dave's memory, and know that he'd appreciate a small tribute in a piece of technical documentation probably better than anything else. Thanks for everything, Dave . . . you will be deeply missed.

![Dave Perry](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/education_data_architecture/images/alumni_list_dave_perry.png)