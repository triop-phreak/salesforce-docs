---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3ba87ff41c8bf1a00c9bd67ff744345a287c908ad5ae76d87b3485a09942b62
title: Multilingual Solutions Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sol_translate.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sol_translate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f361b79cd8d589ddfb89bd9d6ff53759fa9d6f4af7eadfbe6dde30f126bb92f3
description: The multilingual solutions feature helps you translate solutions and solution categories into the languages supported by Salesforce so that customers and support reps can find answers to inquiries in the language with which they are most comfortable.
products:
  - Service Cloud
release: "264"
---
# Multilingual Solutions Overview

The multilingual solutions feature helps you translate solutions and solution categories into the languages supported by Salesforce so that customers and support reps can find answers to inquiries in the language with which they are most comfortable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Multilingual solutions can lower support costs by:

- Improving customer satisfaction by answering inquiries in the languages preferred by customers
- Deflecting unnecessary incoming calls by providing solutions in languages that are the most useful for customers
- Managing inquiries in multiple languages from one location, anytime and anywhere

There are two types of solutions, a master solution and a translated solution. A master solution is a solution created in any language supported by Salesforce. A master solution can have zero or more translations associated with it, but it cannot be linked to another master solution. A translated solution is a solution that is translated into another language supported by Salesforce and associated with exactly one master solution. A translated solution can't have the same language as its master solution or any other translated solutions associated with that master solution. A translated solution can't have other translated solutions associated with it.

You can work with multilingual solutions from the following:

- Solutions Tab: When creating a new solution, users can choose a language in which to write the solution from the Language picklist field. Once the solution is saved, it becomes a master solution. Users can then create a translated solution by clicking **New** on the Translated Solutions related list of the master solution detail page. When a master solution is modified, users can adjust the statuses of its translated solutions to indicate that they may need translating.
- Cases Tab: When users search for relevant solutions on a case by entering keywords in the Solutions related list and clicking **Find Solution**, search results include solutions in all languages that have matching keywords. Alternatively, if suggested solutions is enabled for cases, users can click **View Suggested Solutions** to find relevant solutions in multiple languages if they share common words with the case.
- Self-Service Portal: If multilingual solution search is enabled for your Self-Service portal, customers automatically view solution search results in their preferred language as specified in their Self-Service user information settings. Customers can also choose to view solution search results in a specific language or all supported languages via a language drop-down list. By default, the Login Page of your Self-Service portal displays in your organization's language.
- Public Solutions: If multilingual solution search is enabled for your public solutions, customers can choose to view solution search results in a specific language or all supported languages via a language drop-down list. By default, public solutions display in your organization's language.
- Solution Categories: Users with the “Manage Translation” permission can use the translation workbench to translate solution categories so that they display in the language of each user on the Solutions tab and in the preferred language of each customer on the Self-Service portal as specified in the customer's user settings. Solution categories are not translated for public solutions.
- Reports: You can track translated solutions marked Out of Date by choosing the Translated Solutions report. Running this report also lists the title and details of translated solutions. You can also create a custom report for multilingual solutions using the Master and Translated Solutions report type.
- List Views: You can see which translated solutions are marked Out of Date and may need translating by creating a custom list view on the Solutions tab and entering the following search criteria: “Out of Date equals True”.
- Import: The Data Import Wizard includes options to import master and translated solutions and associate them with each other.

To learn more about enabling multilingual solutions, see [Enable Multilingual Solutions](https://help.salesforce.com/s/articleView?id=service.sol_enable_translate.htm&release=264.0.0&type=5 "You can turn on multilingual solutions so users have the ability to translate solutions into multiple languages.").

#### See Also

- [Enable Multilingual Solutions](https://help.salesforce.com/s/articleView?id=service.sol_enable_translate.htm&release=264.0.0&type=5 "You can turn on multilingual solutions so users have the ability to translate solutions into multiple languages.")
- [Categorize Solutions](https://help.salesforce.com/s/articleView?id=service.sol_category.htm&release=264.0.0&type=5 "Use solution categories to group similar solutions together. Each solution can belong to more than one category.")
- [Create Solutions](https://help.salesforce.com/s/articleView?id=service.creating_solutions.htm&release=264.0.0&type=5 "You can create a solution from the sidebar or Solutions tab and while closing a case.")