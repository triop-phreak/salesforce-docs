---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06ae799d77ebf428ea34edb61d5576833cafe1f9c94cb48234e3366fe25837a0
title: Tableau Server 업그레이드 개요
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75fb7c9275ddb9ef9a7d1a2b323301e7f1e600a8e43f9ee349aaf64b63ab8a1a
description: Overview of upgrading Tableau Server on Windows.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 업그레이드 개요

이 섹션의 항목은 Linux 기반 Tableau Server의 기존 설치를 업그레이드하는 데 도움이 되는 정보를 제공합니다. 실제로 업그레이드를 수행하기 전에 필요한 계획 및 테스트의 권장 단계를 설명합니다. 최상의 방법에 대한 정보를 제공하며 업그레이드를 실제로 수행할 준비가 되면 단일 노드 서버 및 다중 노드 설치를 업그레이드하는 단계에 대해 설명합니다. 가능한 경우 잠재적인 위험과 이를 방지하는 데 도움이 되는 정보도 제공합니다.

**참고:** Tableau Desktop, Server 및 Prep의 기능을 검색하거나 전체 기능 목록을 통해 현재 버전의 Tableau를 이후 버전과 비교하려면 [Tableau 릴리스 탐색기](https://public.tableau.com/shared/FPFZX9XB3?:display_count=n&:origin=viz_share_link)를 사용하십시오.

Windows에서 Tableau Server를 사용하려고 하십니까? [Tableau Server 업그레이드 개요](https://help.tableau.com/current/server/ko-kr/upgrade.htm "새 브라우저 탭에서 항목이 열림")를 참조하십시오.

### 컴퓨터 운영 체제 업그레이드

**중요:** 모든 주 버전 운영 체제 또는 Linux 시스템 커널 업그레이드(예: RHEL 7.x에서 RHEL 8.x로의 업그레이드)는 블루/그린 가이드라인을 사용하여 수행해야 합니다. **Tableau Server를 이미 실행 중인 컴퓨터에서 바로 주 버전 업그레이드를 수행하지 마십시오.** 아래 단계를 따르더라도 Tableau Server가 전혀 시작되지 않으면 불안정한 상태가 됩니다.  
  
**Tableau Server를 실행하는 컴퓨터에서 사용자가 직접 주 OS 버전 업그레이드를 수행하면 설치된 Tableau Server가 지원되지 않게 됩니다.**  
  
블루/그린 업그레이드에 대한 자세한 내용은 [블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-blue-green.htm)를 참조하십시오.

Tableau Server 컴퓨터 또는 클러스터의 노드에서 운영 체제를 업그레이드하는 경우 업그레이드에 대한 모범 사례를 검토하고 따르십시오. **주요 업그레이드(예:** **RHEL 7.x에서 RHEL 8.x로의 업그레이드****)는 블루/그린 가이드라인을 사용하여 수행해야 합니다.** 자세한 내용은 [Tableau Server 컴퓨터 업데이트를 위한 모범 사례](https://help.tableau.com/current/server-linux/ko-kr/upgrade_best_practices_server.htm) 및 [블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-blue-green.htm)를 참조하십시오.

**중요:** 버전 2026.3부터 Tableau Server는 PostgreSQL(리포지토리) 데이터베이스의 pgvector 확장 프로그램이 필요한 서비스를 설치합니다.Tableau Server 버전 2026.2부터 이미 설치되어 있지만, 외부 리포지토리를 사용하는 경우 pgvector 확장 프로그램을 별도로 설치하고 구성해야 할 수 있습니다.자세한 내용은 [Tableau Server 및 PostgreSQL의 pgvector 확장 프로그램 정보](https://help.tableau.com/current/server-linux/ko-kr/server_repository_pgvector.htm)를 참조하십시오.

## 업그레이드 경로 선택

### 블루/그린 업그레이드

블루/그린 업그레이드는 특수한 유형의 업그레이드 접근 방식으로, 최소한의 가동 중단 시간을 제공하지만 풍부한 지식을 갖춘 IT 팀과 리소스를 구현해야 합니다. 이러한 솔루션이 모든 조직에 적합한 것은 아니지만, 적절한 기술 지식과 직원을 보유한 조직에게는 올바른 업그레이드 솔루션이 될 수 있습니다. 자세한 내용은 [블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-blue-green.htm)를 참조하십시오.

### 현재 위치 업그레이드

Linux에서 Tableau Server를 업그레이드하는 단계는 [Tableau Server 업그레이드(Linux)](https://help.tableau.com/current/server-linux/ko-kr/sug_plan.htm)를 참조하십시오.

## 이 섹션의 다른 문서