---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e2cb11a32815676019592612d2c02b2eebb88444fde9fa4f78330c14751d93b
title: Combine Data from Multiple Data Streams with cogroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-examples-cogroup.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-examples-cogroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 875c313a16f05feb791d947f01fceefbb5ebfe96fe973867a0e60e11ef23402d
products:
  - CRM Analytics
---

# Combine Data from Multiple Data Streams with cogroup

You can combine data from two or more data streams into a single data stream using `cogroup`. The data streams must have at least one common field.

## Example - Inner cogroup

Suppose that you want to understand how much time your reps spend meeting with each account. Is there a relationship between spending more time and winning an account? Are some reps spending much more or much less time than average? To answer these questions, first combine meeting data with account data using `cogroup`.

Suppose that you have a dataset of meeting information from the Salesforce Event object. In this example, your reps have had six meetings with four different companies. The Meetings dataset has a MeetingDuration column, which contains the meeting duration in hours.

![Diagram showing the meeting dataset.](https://developer.salesforce.com/media/bi_dev_guide_saql/bi_saql_cogroup_ds_meeting.png)

The account data exists in the Salesforce Opportunity object. The Ops dataset has an Account, Won, and Amount column. The Amount column contains the dollar value of the opportunity, in millions.

![Diagram showing the Ops datasets.](https://developer.salesforce.com/media/bi_dev_guide_saql/bi_saql_cogroup_ds_account.png)

To see the effect of meeting duration on opportunities, you start by combining these two datasets into a single data stream using `cogroup`.

```nolang
q = cogroup ops by 'Account', meetings by 'Company';
```

Internally (you cannot see these results yet), the resulting cogrouped data stream contains the following data. Note how the data streams are rolled up on one or more dimensions.

```nolang
(1,{(Shoes2Go,2),(Shoes2Go,5)},{(Shoes2Go,1,1.5),(Shoes2Go,0,3})

(2,{(FreshMeals,3),(FreshMeals, 1)},{(FreshMeals,1,2) (FreshMeals,1,1.4)})

(3,{(ZipBikeShare,4)},{(ZipBikeShare,1,1.1)})

(4,{(ZenRetreats,6)},{(ZenRetreats,0,2)})

```

Now the datasets are combined. To see the data, you create a projection using `foreach`:

```nolang
ops = load "Ops";
meetings = load "Meetings";
q = cogroup ops by 'Account', meetings by 'Company';
q = foreach q generate ops.'Account' as 'Account', sum(ops.'Amount') as 'Sum of Amount', sum(meetings.'MeetingDuration') as 'TimeSpent';
```

The resulting data stream contains the sum of amount and total meeting time for each company. The sum of amount is the sum of the dollar value for every opportunity for the company.

![Diagram showing the combined dataset.](https://developer.salesforce.com/media/bi_dev_guide_saql/bi_saql_cogroup_ds_result.png)

Now that you have combined the data into a single data stream, you can analyze the effects that total meeting time has on your opportunities.

**See Also**

- [cogroup](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/reference/bi-saql-statement-cogroup.md)
