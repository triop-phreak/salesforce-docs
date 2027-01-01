---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a02f33da53885a4d8d3a0b0696a0d1f987d065fe1295f87ca7ff3f0cf281847e
title: Automate the Cleanup of Asynchronous Rating Data​
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_automate_the_cleanup_of_asynchronous_rating_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_automate_the_cleanup_of_asynchronous_rating_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 852ad5036b420039b1f8544c5583b7a65f54eed3aa7cdf341d4d7532aa94043f
description: Save time and effort by using custom settings and a scheduled batch job to remove unnecessary large group quoting and enrollment rating data. Choose whether or not to purge data and set the purge frequency as per your business needs. Keep your org running smoothly and reduce manual maintenance with rating data cleanup automation.
products:
  - Insurance
release: "264"
---
# Automate the Cleanup of Asynchronous Rating Data​

Save time and effort by using custom settings and a scheduled batch job to remove unnecessary large group quoting and enrollment rating data. Choose whether or not to purge data and set the purge frequency as per your business needs. Keep your org running smoothly and reduce manual maintenance with rating data cleanup automation.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package and the Insurance Industries Extension managed package.

**How:** Use the `RatingRetentionDayCount`, `RatingPurgeQueryLimit`, and `RatingPurgeBatchSize` custom settings to specify the rating data purge limits. Then use the `InsRatingRequestPurgeScheduler` batch job to schedule the rating data purge frequency.

## See Also

- [Large Group Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_large_group_rating.htm&release=264.0.0&type=5 "Rating for large groups is based on the rating procedure defined on the plans included in the quote. Rating procedures are created in the Business Rules Engine as Expression Sets.")