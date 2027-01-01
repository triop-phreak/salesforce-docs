---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 138494e085dfccf04359714aba58e46371932492d9ac4f49a70f09b88e388f62
title: Use Feedback to Improve a Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Learning-Map/use-feedback-to-improve-a-model.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/use-feedback-to-improve-a-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aee51d12360ecde127fa5ca636ef9262fbf128d386d0675948ed188f9645c13
products:
  - Salesforce Platform
---
# Use Feedback to Improve a Model

**important:** As of August 14, 2023 the withFeedback attribute has been deprecated and will no longer be supported by Salesforce. To append data to a dataset, add the data locally and create a new dataset and train a new model.

Implementing a deep learning model is an iterative process. Continuing to refine your production model is part of the life cycle.

When you put a model into production, it’s a good idea to let users identify misclassified data as they send in data and get predictions. Creating a method to track misclassified data means that you can quickly get a model up and running. You can then continue to improve the model as you learn more about how it’s used and performs.

Implement a feedback loop in your apps with the feedback APIs. The high-level process includes these steps.

1. Build functionality in your app to identify text data that was misclassified.

2. Add the data, along with the correct label, to the dataset. Note that you add the feedback text to the dataset from which the model was created.

3. Train or retrain the dataset, and use the `withFeedback` training parameter.

4. Use the new or updated model after the feedback is incorporated.
