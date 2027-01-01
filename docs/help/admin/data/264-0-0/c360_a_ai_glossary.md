---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7918149160f370ef86c677e7c895e4ab38c42953c99b16d23109c3c88ba350a0
title: Glossary for Predictive AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b97c1123f0f8523bff04492e0a9446cd442fb27aa96ee139bf4a9f2fb10be50
description: Familiarize yourself with terminology that is commonly associated with predictive AI in AI Models (formerly Einstein Studio).
products:
  - Data 360
release: "264"
---
# Glossary for Predictive AI

Familiarize yourself with terminology that is commonly associated with predictive AI in AI Models (formerly Einstein Studio).

Actionable Variable

An actionable variable is an explanatory variable that people can control or influence, such as deciding which marketing campaign to use for a particular customer. Contrast these variables with explanatory variables that can’t be controlled, such as a customer’s street address or a person’s age. If a variable is designated as actionable, the model uses prescriptive analytics to suggest actions the user can take to improve the predicted outcome.

Actual Outcome

An _actual outcome_ is the real-world value of an observation's outcome variable after the outcome has occurred. Model performance is calculated by comparing how closely predicted outcomes come to actual outcomes. An actual outcome is sometimes called an _observed outcome_.

Algorithm

An _algorithm_ is what predictive modeling uses to create a model. Models created in AI Models use one of several algorithms: generalized linear model (GLM) is a regression-based algorithm, while gradient boosting machine (GBM) and XGBoost are decision tree-based machine learning algorithms.

Attribute

See _variable_.

Auth Header

An _authentication header_ is part of the HTTP request sent by a client to the server when making API requests. It provides information that the server uses to verify the client identity and permissions to access the requested resource.

Binary Classification

The _binary classification_ use case applies to business outcomes that are binary: categorical (text) fields with only two possible values, such as win-lose, pass-fail, public-private, retain-churn, and so on. These outcomes separate data into two distinct groups. For analysis purposes, Einstein converts the two values into Boolean true and false. Logistic regression is used to analyze binary outcomes. Binary classification is one of the main use cases that created models in AI Models support. Compare with _Regression_.

Cardinality

_Cardinality_ is the number of distinct values in a category. Variables with high cardinality (too many distinct values) can result in complexity that’s difficult to interpret. Created models in AI Models support up to 100 categories per variable. You can optionally consolidate the remaining categories (categories with fewer than 25 observations) into a category called **Other**. Null values are put into a category called **Unspecified**.

Categorical Variable

A _categorical variable_ is a type of variable that represents qualitative values (categories). A model that represents a binary classification use case has a categorical variable as its outcome. See _category_.

Category

A _category_ is a qualitative value that usually contains categorical (text) data, such as Product Category, Lead Status, and Case Subject. Categories are handy for grouping and filtering your data. Unlike numeric variables, you can’t perform math on categories.

Causation

_Causation_ describes a cause-and-effect relationship between things. In predictive modeling, causality refers to the degree to which variables influence each other (or not), such as between variables and an outcome variable. Some variables can have an obvious, direct effect on each other (for example, how price and discount affect the sales margin). Other variables can have a weaker, less obvious effect (for example, how weather can affect on-time delivery). Many variables have no effect on each other: they are independent and mutually exclusive (for example, win-loss records of soccer teams and currency exchange rates). It's important to remember that you can’t presume a causal relationship between variables based simply on a statistical correlation between them. In fact, correlation provides you with a _hint_ that indicates further investigation into the association between those variables. Only with more exploration can you determine whether a causal link between them really exists and, if so, how significant that effect is.

Coefficient

A _coefficient_ is a numeric value that represents the impact that a variable (or a pair of variables) has on the outcome variable. The coefficient quantifies the change in the mean of the outcome variable when there’s a one-unit shift in the variable, assuming all other variables in the model remain constant.

Correlation

A _correlation_ is simply the _association_—or “co-relationship”—between two or more things. In predictive modeling, correlation describes the statistical association between variables, typically between variables and an outcome variable. The strength of the correlation is quantified as a percentage. The higher the percentage, the stronger the correlation. However, keep in mind that correlation is _not_ causation. Correlation merely describes the strength of association between variables, not whether they causally affect each other.

Count

A _count_ is the number of observations (records) associated with model training. The count can represent all observations in the data, or the subset of observations that meet associated filter criteria.

Date Variable

A _date variable_ is a type of variable that contains date/time (temporal) data.

Dependent Variable

See _outcome variable_.

Drift

Over time, a deployed model's performance can _drift_, becoming less accurate in predicting outcomes. Drift can occur due to changing factors in the data or in your business environment. Drift also results from now-obsolete assumptions built into the data on which the model is based. To remedy a model that has drifted, you can refresh it by adjusting settings or retrain it on newer data.

Endpoint URL

The URL that represents the location where a particular API or service can be accessed. It’s where you can make requests to interact with the endpoint of an API.

Ethical Use

Ethical use reflects the application of AI and machine learning for fair and unbiased purposes. With AI Models, it's the practice of producing ethical and accountable models, insights, and predictions. For an overview, take the [Responsible Creation of Artificial Intelligence](https://trailhead.salesforce.com/en/content/learn/modules/responsible-creation-of-artificial-intelligence) Trailhead module.

Feature

See _predictor variable_.

Feature Selection

_Feature selection_ involves choosing the optimum set of features (predictor variables) in a model. Ideally, a model contains the number of variables that best explain variations in the outcome variable. A model with too few variables can be too vague to detect underlying patterns in the data, resulting in an underfitting model. A model with too many variables can be overly specific and too complex to filter out noise in the data, resulting in an overfitting model. Successful feature selection includes the most influential variables with no significant lurking variables (important variables that are missing from the model).

Generalized Linear Model (GLM)

_General Linear Model_ is an equation-based modeling algorithm used to build a model.

Goal

A _goal_ specifies the desired outcome for your model. A model’s goal includes its outcome variable plus your preferred direction (minimize or maximize) for the outcome. For example, your goal could be to maximize margin or to minimize costs. Predictive modeling uses the model goal to orient its analysis and training. See _outcome variable_.

Gradient Boosting

_Gradient Boosting_ is a decision tree-based ensemble machine learning algorithm used to build a model. Also called _Gradient Boosting Machine_ (or _GBM_).

Importance

_Importance_ is the relative influence of a variable on the model's predicted outcome. For models created in AI Models, importance indicates how much the model chooses to use a variable when predicting the outcome. The level of importance is quantified as a percentage. The higher the percentage, the greater the impact. Importance is an advanced metric that considers interactions between variables. If two variables are highly correlated and contain similar information, the model chooses the better variable to use. For example, when predicting energy usage the variables of temperature and number of air conditioner hours are both highly correlated, but only one of the variables receives a high importance score.

Independent Variable

See _predictor variable_.

Inference

An _inference_ is any type of data output produced by an AI model in AI Models.

k-fold Cross-Validation

Model validation process that randomly divides all the observations in the data into four separate partitions of equal size. Next, it completes four test passes (folds) in which three of the partitions serve as the training set and one partition serves as the test set. Metrics are averaged across all four folds.

Key Based Authentication

Authentication that uses an API key to authorize access to an API endpoint. API keys are a common method of securing APIs and controlling access to specific resources.

Leakage

_Leakage_ occurs when the data used to train your model includes one or more variables that contain the information that you’re trying to predict. This can result in models that are extremely accurate when, in actuality, they are problematic. To remedy data leakage, remove any variables from your model that are causing the leakage.

Linear Regression

_Linear regression_ is an analytical technique used for numeric use cases.

Logistic Regression

_Logistic regression_ is an analytical technique used for the binary classification use case.

Lurking Variable

A _lurking variable_ is a variable that is missing from your model but that significantly explains variations in the outcome variable.

Mean

A _mean_ is the statistical average: the sum of all items divided by the number of items.

Model

A _model_ is the sophisticated, custom representation based on a comprehensive, statistical understanding of past outcomes used to predict future outcomes. A model accepts the values of one or more predictor variables as input and produces a predicted outcome as output, along with top factors and improvements (if requested).

Model Builder

The _model builder_ is the tool in AI Models used to create, connect, and edit models.

Modeling Algorithm

A modeling algorithm is what AI Models uses to create a model. Einstein uses one of several algorithms: generalized linear model (GLM) is a linear algorithm, while gradient boosting machine (GBM) and XGBoost are decision tree-based machine learning algorithms.

Model Performance

Model performance are the metrics used to describe the performance of the predictive model. These metrics (quality indicators, which are sometimes called fit statistics) show how well the model's predictions fit the training data in the dataset. For definitions of quality indicators shown in Model Performance, see [Evaluate Model Quality](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics.htm&type=5&language=en_US).

Noise

_Noise_ is any data that doesn’t meaningfully explain variations in your outcome variable. See _signal_.

Numeric Variable

A _numeric variable_ is a type of variable that represents quantitative values (numbers), such as revenue or price. You can do math on numeric variables, such as calculating the total revenue or the average price. A numeric value always has an associated unit of measure, such as currency, volume, or weight. A model that represents a numeric use case has a numeric outcome variable.

Observation

An _observation_ represents an instance of the data. An observation is analogous to a row of data in a table, or a record in Salesforce. For example, if your model’s goal is to maximize opportunity wins, then each observation represents an opportunity.

Outcome

An _outcome_ is the business result. An outcome is typically a key performance indicator (KPI), such as sales margin or opportunity wins.

Outcome Variable

In predictive modeling, the _outcome variable_ is the field used as the single, primary focus for analysis and predictions. The goal of a model is to maximize or minimize its outcome variable. An outcome variable is sometimes referred to as the _response_, the _target variable_, or the _dependent variable_. See _goal_.

Outlier

If Einstein detects outliers in your data, it means that a variable contains data points that are unusually distant from the average value (more than five times the standard deviation from the mean for that variable). Uncommonly large or small numbers, potentially from data entry errors or rare events, affect averages (means) and standard deviations, which can reduce the accuracy of insights or predictions. Outliers can be selectively excluded from a model.

Overfitting

In predictive modeling, _overfitting_ occurs when a model performs well in predicting outcomes on the training data in the data, but less well when predicting outcomes for novel, or unseen data, such as production data. Using too many variables can result in an overly complex predictive model that captures the noise in your data. To mitigate overfitting, created models in AI Models use ridge regression and regularization. See also _underfitting_.

Performance

For predictive models, performance is a qualitative measure of how accurately a model predicts outcomes. For created models in AI Models, use the model’s training metrics to evaluate performance.

Predicted Outcome

A _predicted outcome_ is the result that a predictive model estimates or forecasts based on input data and learned patterns. It represents the model’s best guess for the target variable.

Prediction

In AI Models, a prediction is a derived value (produced by a model) that represents a predicted outcome. You can think of a prediction as the output of a predictive model.

Predictive Model

See _model_.

Predictive Modeling

_Predictive modeling_ is the practice of analyzing historical and current data, based on AI, machine learning, predictive modeling, and statistical techniques to identify patterns and predict probabilistic future outcomes. Predictive modeling is sometimes called _predictive analytics_ or _predictive AI_.

Predictor or Predictor Variable

A variable that a model expects as input. A prediction request passes values for each predictor variable that the model requires. Based on the provided input values, the model's equation produces a prediction as an output. Predictors are also known as _features_ and _independent variables_.

Prescription

A _prescription_ is a suggested action that can improve the likelihood of a desired outcome. Prescriptions are associated with _actionable variables_, which are explanatory variables that people can control. Taking a suggested action can improve the _predicted_ outcome.

R2

_R2_ measures a regression's model's ability to explain variation in the outcome. It represents the proportion of the variance in the outcome variable that is predictable from one or more variables. In general, the higher the R2, the better the model predicts outcomes. R2 is a commonly used metric for regression use cases that predict numeric values.

Ranked Data

_Ranked data_ is used to distribute data by probability. Also known as cumulative fraction, ranked data is often presented as deciles or quantiles. In training metrics for created models in AI Models, gain and lift charts are plotted on an x-axis of percentage of ranked data. For example, a ranked data of 0.1 equates to the top decile, or the 10% of records with the highest scores.

Regression

A _regression_ applies to model outcome variables that are numeric. Predicting a number field is a regression problem with its own set of metrics to measure model quality. In predictive modeling, linear regression is used for numeric outcomes. The numeric use case is one of the main use cases that created models in AI Models support.

Request

An endpoint request is a client's request to a specific URL or endpoint on a server. This request includes the HTTP method, headers, parameters, and, if applicable, a request body.

Residual

A _residual_ is the mathematical difference between the observed (or actual) value and the predicted value. It's calculated as `residual=observed value-predicted value`. Residuals are also known as errors, and are used to assess model quality and accuracy. A positive residual means the prediction was too low, while a negative residual means the prediction was too high.

Response

An endpoint response is a server's reply to a client’s request. The request includes an HTTP status code indicating the success or failure of the request, headers providing metadata about the response, and, if applicable, a response body containing the requested data or additional information.

Retriever

A retriever returns relevant facts from textual data, which is indexed in the vector database, to augment a Large Language Model (LLM) prompt. By augmenting prompts with accurate, current, and pertinent information, retrievers improve the value and relevance of LLM responses for the user.

Ridge Regression

_Ridge regression_ is a regularization approach that created models in AI Models use to mitigate model overfitting by preventing coefficients from getting too large.

Sampling

Technique of randomly selecting a subset of observations to analyze for the purpose of reducing the time needed to analyze the data. The sample should be large enough to be sufficiently representative of the variability in the data.

Score

(noun) A prediction associated with an observation. (verb) The process of predicting outcomes for a set of observations.

Secret Key

A secret cryptographic key that’s associated with an API endpoint. The key authenticates and authorizes endpoint requests.

Segment

A _segment_ is a subset of observations (rows) that meet the criteria specified in the segment filter. See _segmentation_.

Segmentation

Segmentation involves filtering data to focus predictions on a particular group, such as a customer type or region.

Sensitive Variable

A sensitive variable contains data that could potentially be associated with unfair treatment. Some examples are variables associated with race, gender, religion, national origin, sexual orientation, disability, or age. Less obvious examples include proxy variables, such as street address or ZIP code, which can reflect discriminatory practices.

Signal

Signal is an indication of a statistically significant and potentially meaningful pattern in your data. For example, an insight can describe a high correlation between a variable and the outcome variable. By investigating the relationship further, you can learn whether the correlation helps explain variations in the outcome (possible signal) or not (possible noise). Sometimes referred to as a _hint_.

Sync Type

The method used to synchronize data between different systems, devices, or applications. Synchronization is the process of maintaining consistency between two or more datasets.

Terminal State

Data that is finalized and not expected to change. An example of finalized data is the date on which an order shipped. A record that has reached its terminal state represents an _actual_ outcome (also called _observed outcome_). Define the conditions under which your model’s outcome variable has attained its terminal state.

Text Variable

See _categorical variable_, _binary outcome_.

Threshold

In a binary classification model, the _threshold_ value tells your model how to classify a binary outcome. For created models in AI Models, if the calculated probability is above the threshold value, Einstein classifies the outcome one way (such as True or Positive). If the calculated probability is below the threshold value, Einstein classifies the outcome the other way (such as False or Negative). The default threshold is 0.5, but you can tune this value up or down to accommodate your use case. The threshold is sometimes called the _Classification Threshold_ or _Decision Threshold_.

Tokens

The units of text that the large language models (LLMs) process and generate. Tokens act as a bridge between the raw text data and numerical representations that LLMs can work with. Examples of units include individual characters, words, subwords, or larger linguistic units.

Top Predictors

_Top predictors_ are the conditions that most significantly drive the predicted outcome, in decreasing order of magnitude. A condition is a data value associated with a column. In created models in AI Models, a predictor consists of one or two conditions. See _predictor variables_.

Training Set

In predictive modeling, the _training set_ is the portion of the data that is used to train the model to make predictions. See also: _validation set_.

Underfitting

In predictive modeling, _underfitting_ occurs when a model performs poorly in predicting outcomes on the training data in the dataset. Underfitting is often a result of an excessively simple model in which there aren't enough variables for a statistical algorithm to capture the underlying patterns in the data. See also _overfitting_.

Unstructured Text

Free-form text that varies in content and length. Examples include customer comments, survey feedback, social media postings, text messages, and emails. Contrast with _categorical variable_.

Validation Set

In predictive modeling, the _validation set_ is the portion of the data used to validate the predictions generated by the trained model. See also: _training set_.

Variable

A _variable_ represents a characteristic of the data you’re analyzing. A variable is analogous to a column in a table or a field in a Salesforce object. For example, an opportunity has variables—such as the opportunity type, lead source, fiscal year, lead source, expected amount—that describe properties associated with each opportunity. Each variable has one data type (number, text, or date). In predictive modeling, relationships among two types of variables are analyzed: outcome variables and variables. Data scientists sometimes refer to variables as _attributes_ or _features_.

XGBoost

_XGBoost_, or extreme gradient boosting, is an extension of GBM that’s optimized for efficiency. XGBoost is a decision tree-based, ensemble machine learning algorithm where groups of decision trees are built sequentially to better fit the data, while avoiding overfitting.

#### See Also

- [_Salesforce Help:_ About Predictive AI](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_about.htm&release=264.0.0&type=5 "Learn key concepts for working with predictive models in AI solutions.")