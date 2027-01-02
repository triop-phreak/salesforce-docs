---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4aa6c00ee1f53fab808d330fa5fb31c345d22e8c05ff25c508da0c95238dc8e
title: "Schritt 2: Konfigurieren von Data Cloud und Aktivieren von Tableau Next"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a4b876bfaa23e040bda020b63e59fb6dca9d391ea07e4f30eb360d497e2f290
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 2: Konfigurieren von Data Cloud und Aktivieren von Tableau Next

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Salesforce-Administrator oder Benutzer mit Tableau Next\-Admin-Berechtigungssätzen.

**Informationen zu diesem Schritt:** Tableau Next verwendet Data 360 zum Hosten und Verwalten all seiner Daten. Nach der Aktivierung und Konfiguration benötigen sowohl Data 360 als auch Tableau Next, dass die Berechtigungssätze den Benutzern erteilt werden.

**Hinweis:** In diesem Schritt wird Data 360 nur konfiguriert, aber es werden keine Daten hinzugefügt. Daten sind für die Verwendung von Tableau Next erforderlich und werden später in diesem Handbuch hinzugefügt.

## Aktivieren von Tableau Next im Salesforce-Setup

**Warum:** Dieser Schritt aktiviert Tableau Next, was erforderlich ist, bevor Sie Tableau Next\-Berechtigungen, -Features und -Daten hinzufügen können.

So geht‘s

1. Geben Sie im Feld „Schnellsuche“ in „Setup“ die Zeichenfolge `Tableau Next` ein, und wählen Sie diese Tableau Next\-Setup aus.
2. Aktivieren Sie Tableau Next.
3. Wählen Sie in Tableau Next in der unteren linken Ecke Verwaltung aus.
4. Klicken Sie auf Einstellungen.
5. Aktivieren Sie den Schalter für Beta-Connectoren.

Wenn Tableau Next bereits aktiviert ist, ist es möglich, dass jemand in Ihrer Organisation bereits Marketing Performance für Marketing Cloud eingerichtet hat.

## Zuweisen von Data 360- und Tableau Next\-Berechtigungssätzen zu Benutzern

**Warum:** Benutzer benötigen sowohl Data 360- als auch Tableau Next\-Berechtigungen, um auf Daten in Tableau Next zugreifen zu können. Die verschiedenen Tableau Next\-Berechtigungssätze sind einem erforderlichen Data 360-Berechtigungssatz zugeordnet und steuern, was Benutzer in Tableau Next und Data 360 tun können. In diesem Schritt weisen Sie Benutzern sowohl Tableau Next als auch Data 360-Berechtigungssätze zu.

Informationen zu den für diese Berechtigungssätze erforderlichen Lizenzen finden Sie unter [Tableau Next\-Berechtigungssätze und Lizenzen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Berechtigungssatz</td><td style="font-weight: bold;">Beschreibung des <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Berechtigungssatzes</td><td style="font-weight: bold;">Anforderung an den Data 360-Berechtigungssatz</td></tr><tr><td>Tableau Unmetered Admin</td><td>Ermöglicht den Zugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Setup und den Bearbeitungszugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Features in der Produktionsumgebung. Der Zugriff umfasst nicht gemessene Workloads vom Typ „Analytical Insights“ (Analytische Erkenntnisse) und „Agentic Analytics“ (Agentenbasierte Analysen).</td><td>Data Cloud-Architekt</td></tr><tr><td>Tableau Unmetered-Plattformanalyst</td><td>Erlaubt Bearbeitungszugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Features in Produktionsorganisationen. Der Zugriff umfasst nicht gemessene Workloads vom Typ „Analytical Insights“ (Analytische Erkenntnisse) und „Agentic Analytics“ (Agentenbasierte Analysen).</td><td>Data Cloud-Architekt</td></tr><tr><td>Tableau Unmetered Self-Service-Analyst</td><td>Ermöglicht Bearbeitungszugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Features in persönlichen Organisationen und Lesezugriff in Produktionsorganisationen. Der Zugriff umfasst nicht gemessene Workloads vom Typ „Analytical Insights“ (Analytische Erkenntnisse) und „Agentic Analytics“ (Agentenbasierte Analysen).</td><td>Data Cloud-Benutzer</td></tr><tr><td>Tableau Unmetered Self-Service-Nutzer</td><td>Ermöglicht den Lesezugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Features. Der Zugriff umfasst nicht gemessene Workloads vom Typ „Analytical Insights“ (Analytische Erkenntnisse) und „Agentic Analytics“ (Agentenbasierte Analysen).</td><td>Data Cloud-Benutzer</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Verbraucher (nicht gemessen)</td><td>Der Benutzer kann <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Dashboards, -Arbeitsbereiche und -Metriken anzeigen. Der Zugriff umfasst nicht gemessene Workloads vom Typ „Analytical Insights“ (Analytische Erkenntnisse) und „Agentic Analytics“ (Agentenbasierte Analysen).</td><td>Data Cloud-Benutzer</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Admin</td><td>Der Benutzer kann <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>einrichten und Benutzerberechtigungen zuweisen, und er verfügt über Bearbeitungszugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Features in der Produktionsumgebung.</td><td>Data Cloud-Architekt</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Plattform-Analyst</td><td>Der Benutzer hat Bearbeitungszugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Features in der Produktionsumgebung.</td><td>Data Cloud-Architekt</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Self-Service-Analyst</td><td>Der Benutzer kann <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Dashboards, -Arbeitsbereiche und -Metriken anzeigen.</td><td>Data Cloud-Benutzer</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Verbraucher</td><td>Der Benutzer kann <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-Dashboards, -Arbeitsbereiche und -Metriken anzeigen.</td><td>Data Cloud-Benutzer</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Eingeschränkter Verbraucher</td><td>Der Benutzer hat Lesezugriff auf <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Intelligent Apps.</td><td>Data Cloud-Benutzer</td></tr><tr><td>In <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> enthaltene App</td><td>– Der Benutzer kann Analysen anzeigen, die im Lieferumfang von <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> enthalten sind.</td><td>Data Cloud-Benutzer</td></tr></tbody></table>

So geht‘s

Erstellen Sie vor dem Zuweisen von Berechtigungen eine Liste der Benutzer und verwenden Sie die obige Tabelle, um zu ermitteln, welchen Tableau Next\-Berechtigungssatz und welchen entsprechenden Data Cloud-Berechtigungssatz jeder Benutzer benötigt.

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ das Wort `Users` ein und wählen Sie Users aus.
2. Wählen Sie einen Benutzer aus und klicken Sie auf Berechtigungssatz-Zuweisungen.
3. Klicken Sie auf Zuweisungen bearbeiten.
4. Wählen Sie einen Tableau Next\-Berechtigungssatz für diesen Benutzer aus der obigen Tabelle aus.
5. Wählen Sie den Berechtigungssatz Data Cloud-Architekt aus und klicken Sie auf Hinzufügen.
6. Wählen Sie den Berechtigungssatz Tableau Next\-Admin oder Tableau Next\-Admin (nicht gemessen) aus, und klicken Sie auf Hinzufügen.
7. Speichern Sie Ihre Arbeit.

Wiederholen Sie diesen Schritt für jeden Benutzer in Ihrer Liste.

### Hinzufügen von Benutzern nach Berechtigungssatz

Wenn Sie einer großen Anzahl von Benutzern Berechtigungen zuweisen müssen, können Sie einem Berechtigungssatz gleichzeitig mehrere Benutzer hinzufügen. Gruppieren Sie dazu Benutzer nach den Berechtigungssätzen, die sie in Tableau Next und Data 360 benötigen, und fügen Sie diesen Benutzer dann sowohl die Berechtigungssätze „Tableau Next\-Plattform-Analyst“ als auch „Data Cloud-Architekt“ hinzu.

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ den Text `Permission` ein und wählen Sie Berechtigungssätze aus.
2. Wählen Sie den entsprechenden Tableau Next\-Berechtigungssatz aus.
3. Klicken Sie auf Zuweisungen verwalten.
4. Klicken Sie auf Zuweisungen hinzufügen.
5. Wählen Sie einen oder mehrere Benutzer aus, indem Sie die Kontrollkästchen neben ihren Namen aktivieren.
6. Klicken Sie auf Zuweisen.
7. Führen Sie diese Schritte erneut für dieselben Benutzer aus, indem Sie den entsprechenden Data Cloud-Berechtigungssatz auswählen.

## Sie sind fertig!

Herzlichen Glückwunsch! Jetzt haben Sie Data Cloud und Tableau Next in Ihrer Salesforce-Organisation und Benutzer mit Data Cloud- und Tableau Next\-Berechtigungen. Sie werden in einem späteren Schritt Daten zu Data Cloud hinzufügen. Fahren Sie mit dem nächsten Schritt fort, um die Features zu konfigurieren, mit denen Tableau Next glänzen kann.

_Fahren Sie fort mit_ [Schritt 3: Generative KI aktivieren](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_enable_gen_ai.htm)

## Ressourcen

- [Data Cloud-Berechtigungssätze](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Datenquellenkonfiguration in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next\-Berechtigungssätze und -Lizenzen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) sowie [Zuweisen eines Tableau Next\-Berechtigungssatzes zu einem Benutzer](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Video: [Einrichten eines Tableau Next\-Admins](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)