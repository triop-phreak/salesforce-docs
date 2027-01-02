---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95b6089fd884c3facc2ca1328f784d7f6c0845ebc33faa555c39d421ebc15978
title: Tableau Server 컴퓨터 업데이트를 위한 모범 사례
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/ko-kr/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bf231fa7714a24d330657e1c03b10319e7da48d3f0cea99bd0ba70d2ca37200
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 컴퓨터 업데이트를 위한 모범 사례

이 항목에서는 Tableau Server를 실행하는 컴퓨터에서 부 버전 업그레이드 또는 패치를 적용하는 단계를 설명합니다.

**중요:** 모든 주 버전 운영 체제 또는 Linux 시스템 커널 업그레이드(예: Windows 2019에서 Windows 2022로의 업그레이드)는 블루/그린 가이드라인을 사용하여 수행해야 합니다. **Tableau Server를 이미 실행 중인 컴퓨터에서 바로 주 버전 업그레이드를 수행하지 마십시오.** 아래 단계를 따르더라도 Tableau Server가 전혀 시작되지 않으면 불안정한 상태가 됩니다.  
  
**Tableau Server를 실행하는 컴퓨터에서 사용자가 직접 주 OS 버전 업그레이드를 수행하면 설치된 Tableau Server가 지원되지 않게 됩니다.**  
  
블루/그린 업그레이드에 대한 자세한 내용은 [블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드](https://help.tableau.com/current/server/ko-kr/server-upgrade-blue-green.htm)를 참조하십시오.

Tableau Server를 실행하는 컴퓨터의 운영 체제나 Linux 커널에 대한 부 버전 업데이트나 패치를 적용하려면:

1. TSM을 사용하여 Tableau Server를 중지합니다.
    
    명령 프롬프트에 `tsm stop`을 입력하고 모든 서비스가 완전히 중지될 때까지 기다립니다.
2. TSM 관리 서비스를 중지하려면 기본적으로 `stop-administrative-services` 스크립트를 실행합니다.
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. IT 팀이나 운영 체제 공급업체의 지시에 따라 클러스터의 모든 노드에서 운영 체제에 패치를 적용합니다.
4. 패치 적용 시 운영 체제 재부팅이 필요한 경우 Tableau Server를 다시 시작하기 전에 Tableau Server 클러스터의 모든 호스트가 재부팅을 완료했는지 확인합니다.
5. TSM으로 Tableau Server를 시작합니다.
    
    명령 프롬프트에 `tsm start`를 입력하고 모든 서비스가 완전히 시작될 때까지 기다립니다.