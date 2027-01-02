---
product: Studio
---

# Mule Debugger View Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Debugger view in Anypoint Studio provides tools to control a running Mule application, such
as running to the next processor, evaluating DataWeave expressions, and starting or stopping
schedulers. Use this reference to learn what each tool does.

![A debugger with a toolbar that has ten buttons and a section labeled ](_images/debugger-reference.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td><strong>Terminate</strong><br>Stop the running application.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><strong>Evaluate DataWeave wxpression</strong><br>Click to evaluate a Dataweave expression.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td><strong>Next processor</strong><br>Runs the application and stops at the next processor in the flow, even if that processor has no breakpoint.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td><strong>Run to processor</strong><br>Runs the application and stops at the selected processor, even if there is no breakpoint at that processor. Emulates the behavior of the <code>run to cursor</code> option in Java debuggers.</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td><strong>Resume</strong><br>Runs the application until the next breakpoint. If there are no other breakpoints in the execution, it runs until executing the entire flow.</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td><strong>Start scheduler</strong><br>When configuring a scheduler processor in your Mule application, this option triggers the scheduler according to the frequency set in the scheduler’s configuration.</td></tr><tr><td><i data-value="7"></i><b>7</b></td><td><strong>Stop scheduler</strong><br>When configuring a scheduler processor in your Mule application, this option stops the initiated scheduler. This function only works if the Scheduler has been initiated using the <code>start scheduler</code> function.</td></tr><tr><td><i data-value="8"></i><b>8</b></td><td><strong>Add expression to watches</strong><br>Adds the current DataWeave expression to the watch list.</td></tr><tr><td><i data-value="9"></i><b>9</b></td><td><strong>Remove expression to watches</strong><br>Removes the selected DataWeave expression from the watch list.</td></tr><tr><td><i data-value="10"></i><b>10</b></td><td><strong>Remove all expressions from watches</strong><br>Removes all DataWeave expression from your watch list.</td></tr></tbody></table>
