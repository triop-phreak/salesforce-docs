---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4547e41f912ad290f26036eadf93eb604c901d3589dabbb808285bf75ee9dfa
title: Tableau Server 파일 저장소
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d0ffe0e614bea875beaaecc03fd70143f2f9f0e5552c762ce5ccadf247e7603
description: Understand the Tableau Server File Store process for storing extracts.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 파일 저장소

이 항목에서는 Tableau Server에서 로컬로 실행되도록 구성된 파일 저장소 프로세스에 대해 설명합니다. 그러나 파일 저장소는 로컬로 실행할 수 있을 뿐만 아니라 Tableau Server 외부에서 실행할 수도 있습니다. Tableau Server 외부 파일 저장소에 대한 자세한 내용은 [Tableau Server 외부 파일 저장소](https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_storage.htm)를 참조하십시오.

Tableau Server File Store 프로세스는 추출의 저장소를 제어합니다. 파일 저장소가 설치될 때 노드에 아직 데이터 엔진 인스턴스가 없다면 Data Engine도 설치됩니다. 고가용성(HA) 환경에서는 File Store 노드 하나가 실행 중지된 경우에도 다른 파일 저장소 노드를 사용할 수 있도록 추출이 모든 파일 저장소에서 동기화됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">File Store 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## decommission 명령

파일 저장소 인스턴스를 제거하거나 제거해야 하는 경우 먼저 `tsm topology filestore decommission` 명령을 사용하여 파일 저장소를 해제해야 합니다. 먼저 파일 저장소를 해제하지 않고 제거하려고 시도하면 파일 저장소를 해제하라는 메시지가 나타납니다. 파일 저장소를 해제하면 파일 저장소 인스턴스가 읽기 전용 모드가 되고 인스턴스에 포함된 모든 고유 데이터가 클러스터의 다른 파일 저장소에 복사됩니다. 파일 저장소 인스턴스가 해제되는 동안 상태 페이지에 메시지가 표시되고 모든 고유 콘텐츠가 다른 파일 저장소 노드로 복사된 후에는 해제된 노드가 제거할 준비가 완료된 상태로 표시됩니다.

### Administrative Controller와 공통된 위치에 있는 경우 파일 저장소 해제

Tableau 백업은 파일 저장소 인스턴스가 TSM Administrative Controller와 같은 노드에 있을 때 가장 빠릅니다. Controller와 공통된 위치에 있는 파일 저장소 인스턴스를 제거하는 경우 백업의 성능 영향과 관련된 경고가 나타납니다.