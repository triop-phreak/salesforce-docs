---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bce5e3666ce324d2b14521f96ee4090982beb54b1aac3996229c4e963937cf78
title: Email Personalization Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_email_personalization_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_email_personalization_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ea7bfecba643afd3401649d35f9e059f7ae5757fd7552f9e0aad33c4b9347e4
description: In Journey Builder, email personalization replaces the personalization string in the email with the matching attribute value found in journey data. This feature means that each personalization string is replaced with the specified attribute value as it exists when the contact enters the journey. Using journey data to substitute personalization strings for data values ensures that emails aren’t sent with blank or unintended data values.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Email Personalization Use Case

In Journey Builder, email personalization replaces the personalization string in the email with the matching attribute value found in journey data. This feature means that each personalization string is replaced with the specified attribute value as it exists when the contact enters the journey. Using journey data to substitute personalization strings for data values ensures that emails aren’t sent with blank or unintended data values.

For example, a credit monitoring service, Cirrus, launches an email campaign to engage customers whose scores fall below 500 points. This campaign sends emails encouraging customers to increase their credit scores. Also, emails sent by the service include the low credit score as an incentive and a reminder.

Assuming Cirrus continually updates a data extension with updated customer credit scores, the service follows this procedure to set up its journey:

- Cirrus creates a journey called Low Credit Score Email Series.
- Cirrus creates an entry event using Contact Data as the Event Type.
- Cirrus selects the Credit Scores data extension as the event source.
- Using contact data, Cirrus drags the Score attribute into the filter expression.
- To admit all customers whose credit score is below 500, Cirrus uses the is less than operator and types "500" to create its filter.
- To create its first email send, Cirrus drags an email activity onto the journey canvas.
- Cirrus selects an email with messaging that informs recipients their credit score is below 500. The email includes a personalization string that looks at the journey data Score attribute to locate each customer’s low credit score.
- Cirrus adds a 30-day wait period following this email.
- Cirrus drags a decision split onto the canvas, configuring its first path to include contacts whose credit score is now greater than 500. The marketer configures the second path to include contacts whose credit score is lower than 500.
- In each path following the decision split, the marketer drags an email activity.
- In the first path, the marketer selects an email to congratulate customers who have raised their credit score. The marketer uses a personalization string to find each customer’s previous credit score in journey data, and AMPscript to find their current score in contact data. The email includes both scores.
- In the second path, the marketer selects an email to encourage customers who haven’t yet raised their credit score. The marketer uses a personalization string to find each customer’s previous credit score in journey data, and AMPscript to find their current score in contact data. The email includes both scores.

#### See Also

- [Personalization in the Journey Builder Email Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_personalization_in_the_journey_builder_send_email_activity.htm&release=264.0.0&type=5 "Personalize email content sent by Journey Builder using the Marketing Cloud Engagement email personalization features.")