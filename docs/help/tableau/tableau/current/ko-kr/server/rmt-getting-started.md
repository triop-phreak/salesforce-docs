---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 011e1b6dcce50f037f8f5ba5b054f53f186373569fc47b7f43069f224418eac4
title: Resource Monitoring Tool 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7882a17c77e5be2a648231764a2890bd5e40dd392950d9a2e3662c4b88cc21d
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 시작하기

이 문서는 Tableau Resource Monitoring Tool를 시작하는 데 유용한 정보를 제공합니다. 또한 Resource Monitoring Tool 설치 전에 준비해야 하는 정보와 관련된 다른 문서에 대한 링크와 업그레이드 및 기타 유용한 리소스에 대한 링크가 포함되어 있습니다.

회사 가치인 평등에 맞추려는 노력의 일환으로 가능한 경우 비포용적인 용어를 변경했습니다. 특정 위치에서 용어를 변경하면 해당 변경이 너무 큰 영향을 미칠 수 있으므로 기존 용어를 유지합니다. 따라서 CLI 명령 및 옵션, 설치 폴더, 구성 파일 및 기타 인스턴스에는 계속해서 이러한 용어가 표시될 수 있습니다. 자세한 내용은 [Tableau 도움말 정보](https://help.tableau.com/current/tableau/ko-kr/about-tableau-help.htm)를 참조하십시오.

## 설치 전

### Tableau Server와의 제품 호환성

지원되는 Tableau Server 버전을 모니터링하기 위해 Resource Monitoring Tool를 설치할 수 있습니다.

아래 표에는 Resource Monitoring Tool(RMT)와 Tableau Server 간의 버전 호환성이 나와 있습니다.

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>RMT 버전</th><th>OS 지원</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 버전</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Resource Monitoring Tool 서버(RMT 서버) 및 에이전트 호환성

일반적으로 호환되는 RMT 서버 및 에이전트를 설치하려면 동일한 버전의 RMT 서버와 에이전트를 설치하는 것이 좋습니다. RMT 서버 버전과 호환되지 않는 버전을 사용하는 에이전트가 있는 경우 중요 인시던트가 기록됩니다. 자세한 내용은 [에이전트 인시던트](https://help.tableau.com/current/server/ko-kr/rmt-incidents-agents-unlicensed.htm)를 참조하십시오.

### 개념 및 용어

Resource Monitoring Tool 항목에 사용되는 개념 및 용어에 익숙해지도록 하십시오. 자세한 내용은 [개념](https://help.tableau.com/current/server/ko-kr/rmt-concepts.htm)을 참조하십시오.

### 설치 아키텍처

Resource Monitoring Tool에는 Resource Monitoring Tool 서버(RMT 서버)와 에이전트라는 두 가지 주요 구성 요소가 있습니다. RMT 서버는 자체 컴퓨터에 설치되어야 하고 에이전트는 Tableau Server 클러스터의 각 노드에 설치됩니다. 설치 아키텍처에 대한 자세한 내용은 [Tableau Resource Monitoring Tool 설치](https://help.tableau.com/current/server/ko-kr/rmt-admin-installation.htm)를 참조하십시오.

Resource Monitoring Tool 설치의 개략적인 모양입니다. 이 다이어그램에서는 3개 노드 Tableau Server 클러스터를 보여 줍니다.

![프로덕션과 개발/테스트 둘 다를 위한 마스터 서버와 Tableau 서버 클러스터 간의 관계를 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server/ko-kr/Img/rmt-setup-architecture.png)

### Resource Monitoring Tool의 최소 하드웨어 요구 사항 및 권장 사항

Resource Monitoring Tool는 Tableau Server 설치에서 수집된 모니터링 데이터에 대한 처리, 집계, 저장 및 웹 인터페이스를 모두 처리합니다. 프로덕션 환경에서 사용하는 경우 Resource Monitoring Tool를 설치하는 컴퓨터는 최소 하드웨어 권장 사항을 충족하거나 초과해야 합니다. 자세한 내용은 [Tableau Resource Monitoring Tool의 최소 하드웨어 요구 사항 및 권장 사항](https://help.tableau.com/current/server/ko-kr/rmt-min-hardware-req.htm)을 참조하십시오.

### Resource Monitoring Tool의 설치 전 검사 목록

Resource Monitoring Tool를 설치하기 전에 이러한 작업 항목을 검토하고 필요한 모든 단계를 완료하십시오. [설치 전 검사 목록 - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/ko-kr/rmt-install-checklist.htm)

## Resource Monitoring Tool 업그레이드

Resource Monitoring Tool 업그레이드 방법에 대한 지침은 [Resource Monitoring Tool 업그레이드](https://help.tableau.com/current/server/ko-kr/rmt-admin-upgrade.htm)를 참조하십시오.

## 문제 해결

지원 팀에 문의하기 전에 [Tableau Resource Monitoring Tool 문제 해결](https://help.tableau.com/current/server/ko-kr/rmt-faq.htm)에서 일반 질문에 대한 답변을 확인하시기 바랍니다.

## 이 섹션의 다른 문서