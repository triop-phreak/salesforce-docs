---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b92d9c0790b9b216fbe14ec46f073bb1c71d19700ae0e6509f2210df8cc2756d
title: Show Users the Top Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-user-nba.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-nba.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ec5474c6507782abc63ec5b6a7b63ed375f65960ad3cce1fb55b06bdabe295f
products:
  - Service Cloud
---

# Show Users the Top Recommendations

You can show the top recommendations from your Einstein Next Best Action strategies in the Actions & Recommendations component. To display recommendations, configure a deployment in Setup or programmatically with the metadata type RecordActionDeployment.

For example, Awesome Bank wants to present credit card offers to customers that have good credit scores. First, Maria creates flows that can walk agents or customers through the card application process. Maria configures those flows as Next Best Action recommendations. To filter the right offers and present them to the right customers, Maria sets up an action strategy.

In an Actions & Recommendations deployment, Maria configures the component to show recommendations. She selects strategies that the deployment uses, and configures how the recommendations appear.

![When recommendations exist, the agent can click Recommendations to see the offers.](https://developer.salesforce.com/docs/media/guided_action_nba.png)

When a customer qualifies, the agent clicks **Recommendations** to see the offers. When a recommendation is accepted, the associated flow opens.

**tip:** In your recommendation, keep the labels for the accept and reject buttons to fewer than 10 characters. Otherwise, the buttons don’t appear side by side.

**See Also**  


-   [*Salesforce Help*: Einstein Next Best Action](https://help.salesforce.com/articleView?id=einstein_next_best_action.htm)
