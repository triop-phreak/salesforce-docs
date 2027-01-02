---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0f1d39d58bee89497080a7297e8d07abf75001f641ded671e409e85d6cb40ea7
title: Considering Which Processes to Automate
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/processevaluation-consider.md
canonical_url: https://docs.mulesoft.com/rpa-manager/processevaluation-consider
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ef4bf98a48575e6dc76a54e998bc9c7d5afaf2445399458de450fbee6f00a3c
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Considering Which Processes to Automate

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Consider these aspects before starting robotic process automation:

- Standards

- Qualifiers

- Benefits

- Order

## Standards

There might be several ways in which your company processes the same task. So before proposing a
business process for automation, follow these steps:

1.  Collect

    Ask all employees how they complete a certain task.

2.  Compare

    Compare the answers to get the necessary steps.

3.  Compile

    If possible, compile the necessary steps into one process description and make it a standard in
    your company.

Standardizing business processes helps to prepare automation and avoids automating one task in
multiple ways.

## Qualifiers

Qualifiers are process properties that help determine whether a process can be automated and how
easily this can be done.

The more of the following requirements your process meets, the easier it is to automate:

<table><colgroup><col> <col></colgroup><thead><tr><th>Qualifier</th><th>Description</th></tr></thead><tbody><tr><td><p>Data-driven</p></td><td><p>Processes based on texts or numbers are easier to automate than processes that require an understanding of images or spoken language.</p></td></tr><tr><td><p>Rule-based</p></td><td><p>The better a process can be described using rules, the higher the automation capacity. If a process has both judgement-based parts and rule-based parts, it can be partly automated. The bot carries out the rule-based process parts and waits for human decisions.</p></td></tr><tr><td><p>Uses structured digital input</p></td><td><p>If all related documents are available in digital, structured forms, the process automation is easier. You can use the RPA Builder tools to digitize documents.</p></td></tr><tr><td><p>Stable</p></td><td><p>You can only automate a process if it always runs predictably, that is, if it is <em>stable</em>.</p></td></tr></tbody></table>

## Benefits

Benefits are process properties that help you determine how useful the automation of a process is
for the company.

<table><colgroup><col> <col></colgroup><thead><tr><th>Benefit</th><th>Description</th></tr></thead><tbody><tr><td><p>High costs of manual execution</p></td><td><p>A process is costly if either one manual execution takes a lot of time or if it is carried out very often. Automating an expensive process frees employee time for work that cannot be automated.</p></td></tr><tr><td><p>Error-prone</p></td><td><p>Automation that helps prevent errors improves the quality of the process result. Fewer errors lower process costs and increase customer satisfaction.</p></td></tr><tr><td><p>Risky</p></td><td><p>Risks include all events and occurrences that can lead to additional costs or losses, such as breaking the law and associated penalties, fraud, loss of customers and sales, the costs of inefficiencies, poor decisions and corrective action, damaging the company’s reputation, illness and the loss of employees. Automation reduces risks.</p></td></tr><tr><td><p>Use of legacy systems</p></td><td><p>Automate a process to connect or migrate legacy systems to your state of the art systems.</p></td></tr><tr><td><p>Speed-sensitive</p></td><td><p>Automate processes that must finish quickly. Bots work faster than humans.</p></td></tr><tr><td><p>Occurring irregularly</p></td><td><p>Processes that occur only in irregular time intervals and vary in volume make inefficient use of employees. Bots wait patiently for their turn and can be scaled according to need in case of peak demand.</p></td></tr></tbody></table>

## Order

Begin with simpler processes to support the learning curve and to produce quick results. You can
tackle more complex processes if they are well documented and if experienced designers are
available.

The more frequently a process is carried out, the higher the costs and the more effective the
automation. For this reason, consider both the position of the process in the **Process Matrix**
heat map in the view **Process Evaluation**, and the process costs to determine whether and when the
process should be automated.

## See Also

- [Process Evaluation](https://docs.mulesoft.com/rpa-manager/processevaluation-overview)

- [Configuring Process Evaluations](https://docs.mulesoft.com/rpa-manager/processevaluation-configure)

- [Proposing a Process Candidate for Automation](https://docs.mulesoft.com/rpa-manager/processevaluation-propose)

- [Approving a Process for Automation](https://docs.mulesoft.com/rpa-manager/processevaluation-approve)
