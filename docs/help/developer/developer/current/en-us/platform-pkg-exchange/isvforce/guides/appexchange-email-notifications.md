---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eafe4273f465fe1a6830b5678c0c66921690f77697502d35418c76424f43586
title: Installation and Review Email Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-email-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-email-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ada031d4b10a07d880c37db5950b49ae78c72ab4d610f42d97acb0f4379aa9a
products:
  - AppExchange
---

# Installation and Review Email Notifications

Salesforce emails customers who install your AgentExchange solution to request that they review your listing. When customers post reviews or comments on your listing, we notify interested parties.

## Installation Notification Emails

Salesforce emails your customers 30 days after they install your solution. The email thanks customers and encourages them to share their experiences with others by writing a review. We send emails only when:

-   The customer has a valid email address.
-   The customer hasn’t already received a notification.
-   The customer hasn’t yet posted a review.

## Customer Review Notification Emails

When customers post reviews and comments on your AgentExchange listings, Salesforce emails parties who are likely to be interested. The type of email notification depends on the recipient’s role in the conversation (provider, author, or commenter).

|Type of Email Notification|Sent To|Details|
|--------------------------|-------|-------|
|New Review on Your Listing|You, the provider|Sent whenever someone posts a review on AgentExchange. The email is sent to the address provided in the listing’s Customer Reviews Contact field. We recommend periodically checking that the email address is up to date. Edit the listing, click **Fill in the Basics**, and check the email address shown in the Customer Reviews Contact field.|
|New Comment on Your Review|The review author|Sent only if someone other than the review author comments on the review and if the author opted to receive email notifications on their profile. If the author replies to the notification, the reply is posted as a new comment on the review.|
|Also Commented on the Review|The people who commented on the review|Sent to people who commented on a review, aren’t the review author or the author of the comment, and opted to receive email notifications on their profiles. At most, one email notification is sent to each commenter for each new comment. If the person replies to the notification, the reply is posted as a new comment on the review.|
|New Comment on the Review of Your Listing|You, the provider|Sent whenever someone posts a new comment on a review of your listing. The email is sent to the address provided in the listing’s Customer Reviews Contact field. We recommend periodically checking that the email address is up to date. Edit the listing, click **Fill in the Basics**, and check the email address shown in the Customer Reviews Contact field.|

