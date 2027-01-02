---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 158cce2297b25074a852078d64c154bca65608eebd8e5d746dae33acb0a5eb7e
title: Model Confusion Matrix
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Additional-Resources/model-confusion-matrix.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/model-confusion-matrix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a617118a8ba930cff42f9283cd167acbdfe5adc1c7eac67717ca8a9ce946c854
products:
  - Salesforce Platform
---
# Model Confusion Matrix

Building a model is just the beginning of the deep-learning journey. After you create a deep-learning model, you want to know how effective it is—how well it solves the problem that you identified when you began.

Evaluating the effectiveness of a model involves analyzing the model metrics. The terminology and concepts behind model metrics can be confusing at first, so we’ll try to demystify these concepts by using your actual data and real-world examples. Then you can apply these techniques to better understand your own Einstein Vision or Language model.

- [Model Confusion Matrix](#model-confusion-matrix)
  - [Confusion Matrix](#confusion-matrix)
  - [Build the Confusion Matrix](#build-the-confusion-matrix)
    - [Get the Data](#get-the-data)
    - [Build the Matrix](#build-the-matrix)
  - [How to Read the Matrix](#how-to-read-the-matrix)
  - [What the Confusion Matrix Tells You](#what-the-confusion-matrix-tells-you)
    - [Manually Scan Your Data](#manually-scan-your-data)
    - [Identify Misclassified Images](#identify-misclassified-images)
  - [Testing Versus Training Data](#testing-versus-training-data)
  - [A More Advanced Example](#a-more-advanced-example)
  - [Build the Confusion Matrix for an Out-of-Domain Model](#build-the-confusion-matrix-for-an-out-of-domain-model)

## Confusion Matrix

The confusion matrix shows you how well each label (also called a class) in your model performs. You can use this information to evaluate whether you need to add more data to a label or add a different type of data to a label.

When you train a model, the training process randomly selects and holds out some of the data. After the model is created, the training process validates the model by sending the holdout data for prediction. This validation process creates the confusion matrix values.

It can be difficult to interpret the confusion matrix and understand what to do with the information that it provides These steps walk you through the entire process and assume no prior knowledge.

## Build the Confusion Matrix

The first step is to get the model metrics data for your model and build the confusion matrix from that data. The model metrics and confusion matrix data returned by the API vary based on the model type. This process covers the confusion matrix for models with a `modelType` of:

- text-intent
- text-sentiment

### Get the Data

To build the confusion matrix for your model, you make an API call to get the metrics.

1. Identify the correct model metrics endpoint.

   **Einstein Language**
   GET `https://api.einstein.ai/v2/language/models/<MODEL_ID>`
   The response from this call differs based on the type of dataset that the model was created from: `text-intent` or `text-sentiment`. However, the model metrics for a language model always contains a `labels` array and a `confusionMatrix` array.

2. Replace `<MODEL_ID>` with the ID of your model, and use cURL or Postman to make the API call.

The cURL call to get the model metrics looks like this.

```cURL
curl -X GET -H "Authorization: Bearer <TOKEN>" https://api.einstein.ai/v2/language/models/ZWUH3K5NVLQNWPWWSKDLBCXQXU
```

The call to get the model metrics returns a response similar to this JSON.

```json
{
  "createdAt": "2019-06-05T18:09:37.000+0000",
  "object": "metrics",
  "metricsData": {
    "f1": [0.8333333333333333, 0.8333333333333333],
    "labels": ["Mountains", "Beaches"],
    "testAccuracy": 0.8333,
    "trainingLoss": 0.0521,
    "confusionMatrix": [
      [5, 0],
      [2, 5]
    ],
    "trainingAccuracy": 0.981
  },
  "id": "ZWUH3K5NVLQNWPWWSKDLBCXQXU"
}
```

### Build the Matrix

Now that you have the model metrics data for your model, you use that data to build the confusion matrix. As you step through this process, you build the matrix manually. But you use the same logic to create the array programmatically.

1. When you look at the `labels` array in the response JSON, you see two labels in this model. Add one to the number of labels and then create a table with that number of columns and rows. In this case, the table has three rows and three columns.

|     |     |     |
| --- | --- | --- |
|     |     |     |
|     |     |     |

2. Enter each value in the labels array in the column and row headers in the same order that the labels appear in the array. Your matrix now looks like this table.

|               | Mountains | Beaches |
| ------------- | --------- | ------- |
| **Mountains** |           |         |
| **Beaches**   |           |         |

3. Look at the `confusionMatrix` array in the JSON response. It contains an array of numbers for each label. The arrays match the order of the labels: the first array contains predictions for the examples labeled Mountains, and the second array has predictions for the examples labeled Beaches. Add these numbers to the matrix.

|               | Mountains | Beaches |
| ------------- | --------- | ------- |
| **Mountains** | 5         | 2       |
| **Beaches**   | 0         | 5       |

Now your confusion matrix is complete!

## How to Read the Matrix

To make the confusion matrix easier to read, one trick is to add a row to the top with the heading **Actual Label** and a column to the left with heading **Label the Model Predicted**. After you get more familiar with the confusion matrix, you might not need to add the extra labels.

1. Across the top, are the actual labels (Mountains, Beaches) of the validation examples from your dataset.
2. On the left side, are the labels (Mountains, Beaches) that the model predicted for those examples.

![ConfusionMatrixHeadings](https://developer.salesforce.com/media/conf_matrix_headings.png)

Of the 12 examples that were held out for validation and have the actual label Mountains, the model predicted that:

- 5 are in the label Mountains
- 0 are in the label Beaches

Of the six examples that were held out for validation and have the actual label Beaches, the model predicted that:

- 5 are in the label Beaches
- 2 are in the label Mountains

The bold numbers in the matrix indicate the correct predictions. The correct predictions are always positioned in the diagonal cells of the table, which makes it easier to read.

|               | Mountains | Beaches |
| ------------- | --------- | ------- |
| **Mountains** | **5**     | 2       |
| **Beaches**   | 0         | **5**   |

## What the Confusion Matrix Tells You

The confusion matrix gives you a visual explanation of your model’s accuracy. For the test data, it shows you how many examples it predicted correctly and incorrectly and which label it predicted the examples were in.

This confusion matrix is based on a small dataset. But you can still see that the model was confused about two images: It predicted that two examples labeled Beaches belong in the Mountains class.

The model gave incorrect predictions for two examples that are labeled Beaches. This is quite a high percentage (about 40%), given that this is a small dataset. Now what can you do with this information? Here are some guidelines on how to use the confusion matrix and possible issues that it identifies.

### Manually Scan Your Data

The model is created from your labeled data, so the first thing to do is to go back to your data. With a small dataset, an easy step to take is to manually scan the data in the labels that the model is confusing. Check whether any patterns emerge from the source data or how it’s labeled. Sometimes data is added with the wrong label, which you can fix by relabeling the data and creating a new dataset and model.

### Identify Misclassified Images

The model metrics don’t tell you which examples were held out for validation and which of those examples were misclassified. After you create a model, you can programmatically identify the misclassified images by taking all the images from the dataset that you used to create the model and sending them in for a prediction. You call one of these endpoints depending on the model type.

- image: `/predict`
- text-intent: `/intent`
- text-sentiment: `/sentiment`

After you identify the misclassified images, you can analyze them to see what the issue might be. Were the images mislabeled before they were added to the dataset? In the beaches and mountains scenario, do the misclassified images contain both a beach and a mountain? If so, you could consider removing the misclassified images from your dataset.

On the other hand, if you think images that are similar to the misclassified images will come in for prediction—for example, images with both beaches and mountains—consider adding a new label and corresponding examples to your dataset and model.

When the confusion matrix reports misclassification, try adding more data to the misclassified labels. The beach-mountain dataset has only two labels, so you could add more data to both labels and then re-evaluate the confusion matrix.

## Testing Versus Training Data

When you train a dataset to create a model, the training process holds out a percentage of the data for validating the model and uses the rest to create the model. The ratio of test data versus training data is called the split ratio.

When you call the `/train` endpoint, the training process test data percentage defaults to 10 percent for vision models and 20 percent for language models. You can also specify this ratio by using the `trainSplitRatio` parameter.

To get more information about test data and training data, use the API call to get the training status. The call looks like this cURL command.

```cURL
curl -X GET -H "Authorization: Bearer <TOKEN>" -H "Cache-Control: no-cache" https://api.einstein.ai/v2/vision/train/ZWUH3K5NVLQNWPWWSKDLBCXQXU
```

From the following response, you can see:

- 99 examples (images) in total
- 87 examples used to train the dataset and create the model
- 12 examples held out to validate the model

```json
{
  "datasetId": 1017867,
  "datasetVersionId": 13829,
  "name": "Confusion Matrix Test Model",
  "status": "SUCCEEDED",
  "progress": 1,
  "createdAt": "2019-06-05T18:08:27.000+0000",
  "updatedAt": "2019-06-05T18:10:07.000+0000",
  "learningRate": 0.001,
  "epochs": 3,
  "object": "training",
  "modelId": "ZWUH3K5NVLQNWPWWSKDLBCXQXU",
  "trainParams": null,
  "trainStats": {
    "labels": 2,
    "examples": 99,
    "averageF1": 0.7482517482517483,
    "totalTime": "00:01:37:976",
    "transforms": {
      "toFlip": true,
      "toRotate": false,
      "cropLocation": "random"
    },
    "trainingTime": "00:01:35:986",
    "earlyStopping": false,
    "lastEpochDone": 3,
    "modelSaveTime": "00:00:01:049",
    "testSplitSize": 12,
    "trainSplitSize": 87,
    "datasetLoadTime": "00:00:01:989",
    "preProcessStats": null,
    "postProcessStats": null
  },
  "modelType": "image"
}
```

Going back the confusion matrix, if you total up all the numbers in the matrix, that number is equal to the `testSplitSize`—the number of examples held out to test the model.

## A More Advanced Example

Now let’s look at an example from a model with more labels. You can create this Einstein Intent model by following the steps in [Einstein Intent Quick Start](https://developer.salesforce.com/docs/analytics/einstein-vision-language/Einstein-Language/intent-quick-start-custom-classifier.md).

The cURL call to get the model metrics looks like this.

```cURL
curl -X GET -H "Authorization: Bearer <TOKEN>" https://api.einstein.ai/v2/language/models/626SYFRFKHMH2FEX3ND77FXG2I
```

The call to get the model metrics returns a response similar to this JSON. The precision recall curve data has been removed for brevity.

```json
{
  "createdAt": "2019-06-11T19:17:25.000+0000",
  "object": "metrics",
  "metricsData": {
    "f1": [0.6153846153846154, 0.875, 1, 0.6666666666666666, 1],
    "labels": ["Order Change", "Sales Opportunity", "Billing", "Shipping Info", "Password Help"],
    "recall": [],
    "macroF1": 0.7222222222222223,
    "testLoss": 0.44152334332466125,
    "precision": [],
    "threshold": {
      "Billing": 0.83269,
      "Order Change": 0.89199,
      "Password Help": 0.75623,
      "Shipping Info": 0.82936,
      "Sales Opportunity": 0.90116
    },
    "testAccuracy": 0.774193525314331,
    "trainingLoss": 0.020516589283943176,
    "confusionMatrix": [
      [4, 0, 0, 1, 0],
      [0, 7, 0, 1, 0],
      [0, 0, 2, 0, 0],
      [4, 1, 0, 7, 0],
      [0, 0, 0, 0, 4]
    ],
    "trainingAccuracy": 1,
    "precisionRecallCurve": {}
  },
  "id": "626SYFRFKHMH2FEX3ND77FXG2I"
}
```

Follow the previous steps to create the confusion matrix. It looks like this table.

|                       | Order Change | Sales Opportunity | Billing | Shipping | Password Help |
| --------------------- | ------------ | ----------------- | ------- | -------- | ------------- |
| **Order Change**      | **4**        | 0                 | 0       | 4        | 0             |
| **Sales Opportunity** | 0            | **7**             | 0       | 1        | 0             |
| **Billing**           | 0            | 0                 | **2**   | 0        | 0             |
| **Shipping Info**     | 1            | 1                 | 0       | **7**    | 0             |
| **Password Help**     | 0            | 0                 | 0       | 0        | **4**         |

This confusion matrix points to a few areas in the data that you might want to investigate. First, if you look at the Shipping Info column, you see that the model is misclassifying a large percentage of text labeled “Shipping Info.” In particular, the model is classifying quite of few of those examples (4 out of 12) as “Order Change.”

For this case, it would be helpful to send all the examples used to create the dataset into the model for prediction to identify which examples were misclassified. Then you can use that information to identify patterns in the data or labeling that requires correction.

## Build the Confusion Matrix for an Out-of-Domain Model

When you train an intent dataset and use the `multilingual-intent-ood` algorithm, the model handles text that doesn't fit into any one of the model labels. Text that doesn't fit into any of the model labels is also called out-of-domain (OOD) text.

There are some differences in the model metrics and learning curve data for an OOD model.

- The f1 score and all other metrics are returned only for the model labels.
- The confusion matrix includes numbers for the labels in the model as well as for the OOD label. However, the `labels` array includes only labels in the model. It doesn't include an OOD label.

Building the confusion matrix for an OOD model requires one extra step. When you build the confusion matrix for an OOD model, you must manually add a label to the `labels` array. You can name the label any value. Then when you loop through the numbers in the `confusionMatrix`, the last number in each array, and the last array itself, is associated with the OOD label.

For example, the `labels` array for a case routing OOD model might look like this JSON.

```json
"labels": [
  "Shipping Info",
  "Sales Opportunity",
  "Order Change",
  "Password Help",
  "Billing"
  ]
```

The confusionMatrix array returns six arrays and each array has six elements. `"confusionMatrix":[[4,1,0,0,1,2],[0,7,0,0,0,0],[3,0,2,0,1,2],[0,0,0,2,1,1],[1,0,0,0,1,1],[0,0,0,0,0,0]]`

When you build the confusion matrix, be sure to add a sixth label to the labels array so that the matrix is correct: Shipping Info, Sales Opportunity, Order Change, Password Help, Billing, Out of Domain. The final confusion matrix using this data looks like this table.

|                       | Shipping Info | Sales Opportunity | Order Change | Password Help | Billing | OOD   |
| --------------------- | ------------- | ----------------- | ------------ | ------------- | ------- | ----- |
| **Shipping Info**     | **4**         | 1                 | 0            | 0             | 1       | 1     |
| **Sales Opportunity** | 0             | **7**             | 0            | 0             | 0       | 0     |
| **Order Change**      | 3             | 0                 | **2**        | 0             | 1       | 1     |
| **Password Help**     | 0             | 0                 | 0            | **2**         | 1       | 1     |
| **Billing**           | 1             | 0                 | 0            | 0             | **1**   | **1** |
| **OOD**               | 0             | 0                 | 0            | 0             | 0       | 0     |
