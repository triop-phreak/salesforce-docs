---
product: RPA Manager
---

# Bot Management

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Bots are software. They look out for work and automatically carry upcoming processes step by step.
They need a computer with the applications required for the processes installed and specific
instructions.

You manage the bots in the **Bot Management** module. Every bot is assigned to RPA Manager through
an API key. After installation, the bot connects to RPA Manager automatically at defined intervals.
You can then assign licenses, applications, and service times to the bot.

## Getting Started

### Install

1.  Create an API key for each bot before installation.

2.  Install each bot on a separate computer, where the applications needed to run the processes are
    installed.

3.  After successful installation, the bots connects to RPA Manager automatically.

### License

- After you have installed all bots, open the **Bots** view module and assign _Secure Session_
  licenses to each bot that should run processes invisibly.

### Assign Service Times

1.  If a bot should only be available to execute processes at certain times, create the
    corresponding service times in the **Service Times** view module.

2.  Assign any number of service times to a bot by editing each bot in the **Bots** view.

### Assign Applications

1.  In the **Process Applications** view in the **Process Automation** module, enter all the
    applications needed to run processes.

2.  Assign the applications to the bots that can access them by editing each bot in the **Bots**
    view.

### Assign Phases

- Authorize bots for deployment in the test or production phase by editing each bot in the **Bots**
  view.

### Create Processes

- Create processes in the **Process Evaluation** module and automate them in the **Process
  Automation** module.

### Deploy Processes

- Deploy processes to suitable bots in the process configurations in the **Process Management** view
  in the **Process Automation** module.

### Monitor

- The **Bot Execution Plans** view shows which bot is to execute which processes and when.

- The **Process Run Statistics** view shows the results of the processes that have been deployed to
  the bots.

- The **Bot State and Operation** view and the **Deployment Map** view in module **Process
  Monitoring** shows you what the bots are doing right now.

- The widgets **Current Bot Status** and **Bot Workload** can be added to a **Dashboard** in the
  module of the same name.

## Definitions

### Secure Session

A _Secure Session_ is a hidden Windows session that runs invisibly and closed in a separate user
account. The screen does not show what is happening or what information is being processed.

## See Also

- [Installing RPA Bot](../rpa-bot/latest/installation)

- [Configuring RPA Bot](../rpa-bot/latest/configuration)

- [Bot Management](#)

- [Supporting Bots](botmanagement-support)

- [Getting to Know Bots](botmanagement-know)

- [Managing Bots](botmanagement-manage)

- [Troubleshooting Bots](botmanagement-troubleshoot)

- [Process Evaluation](processevaluation-overview)

- [Process Automation](processautomation-overview)

- [Process Monitoring](processmonitoring-overview)
