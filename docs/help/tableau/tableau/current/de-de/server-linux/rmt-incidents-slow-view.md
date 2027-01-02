---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 990c203baaa67eda2353303adfdb68458f641b54cb092888304bd411f370a5a3
title: Slow View
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f87a2108c2841d995987ae13e5de9c7d0b2038dc5eb0630a0caa5b8d4f4bd3c0
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Vorfälle mit langsamer Ansicht

_Slow View_\-Ereignisse werden ausgelöst, wenn ein View-Request zu lange zum Laden benötigt.

Standardmäßig löst ein Slow View-Ereignis eine Warnung aus, wenn eine Ansichtsanforderung mindestens 1 Minute zum Laden benötigt.

## Konfigurieren von Schwellenwerten für Slow View-Vorfälle

Wählen Sie zum Festlegen der Schwellenwerte für Vorfälle mit langsamer Ansicht **Konfiguration** unter dem Menü **Admin** aus, und navigieren Sie zur Registerkarte **Vorfälle**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/current/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Dauer</b></td><td>Erforderlich</td><td>Die Mindestdauer, für die eine Abfrage als langsam angesehen wird. Die Werte werden in Sekunden angegeben.</td></tr><tr><td><b>Tableau-Benutzer</b></td><td>Erforderlich</td><td><p>Dieser Schwellenwert kann entweder auf bestimmte Benutzer angewendet werden, wenn sie Ansichtsanforderungen stellen, oder für alle Benutzer. Der Standard ist <b>Alle Benutzer</b>.</p></td></tr><tr><td><b>Inhalt</b></td><td>Erforderlich</td><td><p>Der Inhalt umfasst Arbeitsmappen und Ansichten. Dieser Schwellenwert kann auf eine einzelne Ansicht oder auf alle Ansichten angewendet werden. Wenn eine Arbeitsmappe angegeben wird, wird der Schwellenwert auf alle Ansichten in dieser Arbeitsmappe angewendet. Um eine Ansicht anzugeben, verwenden Sie die Freigabe-URL. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/embed_structure.htm">Struktur von Ansichts-URLs</a>.<br>Sie können auch bestimmte Ansichten oder Arbeitsmappen ausschließen, indem Sie Ausnahmen angeben.</p><p>Der Standard ist <b>Alle Ansichten</b>.</p></td></tr></tbody></table>

Pro Ansichtsanfrage wird nur ein Ereignis erstellt. Resource Monitoring Tool wertet alle Ereignisauslöser aus und wenn mehrere Auslöser mit einer bestimmten Ansichtsanfrage übereinstimmen, werden die Auslöser in der Reihenfolge ihrer Priorität und Spezifität geordnet. Der Auslöser mit dem höchsten Rang wird verwendet, um den Vorfall zu erstellen.

Beispielsweise wird ein Auslöser mit dem Schweregrad "Kritisch" höher eingestuft als der Schweregrad "Warnung".