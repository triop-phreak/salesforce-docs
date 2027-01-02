---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24541f704a7027bebdf2450ee53a233bbee8cf68ade1c7fd6400f12cb9936519
title: Troubleshooting Tableau Server on AWS
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_aws_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_aws_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1d3c08fa4d9d339d46d8ff870bce623e62c3f468bb79ef0bafc40d4b20b77f2
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Troubleshooting Tableau Server on AWS

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

Follow the suggestions in this topic to resolve common issues with Tableau Server when installed on an Amazon EC2 instance in the AWS cloud.

- **TSM CLI does not work from additional nodes**
    
    The TSM cli is designed so you can run tsm commands from any node in a server cluster by including the `-s` option to specify the name or IP address of the initial node. The following symptom might occur when running TSM commands from multiple nodes in AWS:
    
    - When running a tsm command with the `-s` option, a message can display:
        
        `Unable to verify the server's HTTPS certificate.`
        
        To run TSM at the command line from any node other than the initial node, you need to use the `-s` switch and the private IP address of the initial node.
- **Tableau Server does not use all CPU cores**
    
    One or more of the following symptoms might occur when working with Tableau Server core-based licensing:
    
    - When installing Tableau Server, the installer might show fewer cores than you would expect to see for the computer running Tableau Server.
    - On the Licences page on Tableau Server, the number of cores listed under Licences in Use is less than you would expect to see.
    - When you run `tsm licenses list`, Tableau Server might report fewer cores in use that you would expect to see.
    
    For more information, see [Not All Cores Recognised by Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=en-gb).
- **There is high I/O latency**
    
    Changing the disk driver performance setting to **Better Performance** may give you better results.