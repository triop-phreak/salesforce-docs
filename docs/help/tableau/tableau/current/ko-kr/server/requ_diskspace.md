---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 868ea56149cc37cf7d166b73fbf9fe9fe8a64a164dbe59c8df6f78766eb717ef
title: 디스크 요구 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/ko-kr/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea2856f45623cdb25a7362eef31c1d2ec27016a0d1fe6973c787d068e2fbc6af
description: Understand disk space requirements for Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 디스크 공간 요구 사항

일반적으로 일상적인 사용을 위해 Tableau Server에 할당할 추가 디스크 공간의 양을 예상할 때 추출을 Tableau Server에 게시할지 여부를 고려하고 Tableau Server에 게시할 것으로 예상되는 통합 문서의 수를 고려해야 합니다. 추출을 사용할 예정이라면 수 백 기가바이트(GB)로 시작하는 것이 좋습니다. 추출을 사용하지 않는다면 약 50GB만 있으면 사용 요구 사항을 충족시킬 수 있습니다. 드라이브 공간 알림을 설정하려면 [서버 이벤트 알림 구성](https://help.tableau.com/current/server/ko-kr/email.htm#drive-space)을 참조하십시오.

Linux에서 Tableau Server를 사용하려고 하십니까? [디스크 공간 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/requ_diskspace.htm)을 참조하십시오.

Tableau Server를 사용하려면 적절한 디스크 공간이 있어야 합니다. Tableau Server를 설치할 때 노드의 디스크 공간이 부족하면 Tableau Server 또는 TSM 웹 UI에 액세스할 수 없는 등 비정상적인 성능 문제가 발생할 수 있습니다. 문제 해결 단계에 대해서는 Tableau 기술 자료에서 [Tableau Server 노드의 디스크 공간 사용량 문제 해결](https://help.tableau.com/current/server/ko-kr/trouble_disk_space.htm)을 참조하십시오.

다음은 디스크 공간 요구 사항에 영향을 미치는 요소와 Tableau Server를 설치하도록 선택할 수 있는 위치입니다.

## 드라이브 크기 및 파티션 유형

Tableau Server 드라이브에 사용되는 파티션 유형은 Tableau Server 설치에 사용할 수 있는 공간의 양에 영향을 미칠 수 있습니다.

- MBR(마스터 부트 레코드) 파티션은 최대 2T(2테라바이트)의 파티션 및 하드 드라이브를 지원하며 부팅 드라이브에 사용할 수 있습니다.
- GPT(GUID 파티션 테이블) 파티션 분할은 최대 18엑사바이트 크기의 파티션 및 하드 드라이브를 지원하지만 부팅 드라이브에 사용할 수 없습니다. 추가 드라이브에 Tableau Server를 설치할 경우 매우 많은 디스크 공간을 지원하여 기업이 시간이 지남에 따라 확장할 수 있는 이 파티션 유형을 선택하는 것이 좋습니다.

## Tableau Server에 추출 게시

Tableau Server에 게시될 추출의 수와 각 추출의 크기를 고려합니다. Tableau Server에 여러 추출을 게시한 다음 사용된 디스크 공간을 확인하여 요구 사항을 테스트합니다. 이 디스크 공간의 양을 사용하여 일정 기간 동안 Tableau Server에 게시되는 추출의 수와 기존 추출의 크기가 얼마나 증가하는지 파악할 수 있습니다.

## 추출 새로 고침

추출 새로 고침 중에 임시 디렉터리에 필요한 공간을 고려합니다. 새로 고침 중에 추출이 저장되는 임시 디렉터리에는 추출의 최종 파일 크기보다 최대 3배의 공간이 필요할 수 있습니다.

## 많은 통합 문서 만들기

통합 문서를 사용하는 경우 Tableau Server에 게시되는 통합 문서 수를 고려합니다. 일반적으로 개별 통합 문서는 적은 양의 디스크 공간만 차지하지만 수천 개의 통합 문서가 게시될 것으로 예상되는 경우 통합 문서를 수용할 수 있도록 추가 디스크 공간을 할당할 수 있습니다.

## 로깅

일상적인 관리 및 문제 해결에 도움이 되도록 Tableau Server는 정상 작동의 일부로 로그 파일을 만듭니다. 로깅이 구성된 수준에 따라, 로깅이 Tableau Server 컴퓨터에 필요한 디스크 공간의 양에 상당한 영향을 줄 수 있습니다.

## 백업 및 복원 프로세스

백업을 만드는 데 필요한 디스크 여유 공간은 Tableau Server 리포지토리 및 파일 저장소 서비스의 데이터 양과 tabadmincontroller 서비스가 같은 위치에 있는지에 따라 달라집니다. 백업하는 동안 오래된 추출을 정리하기 위한 백그라운드 작업이 일시적으로 중지됩니다. 즉, 백업하는 동안 추출 새로 고침이 불필요한 파일을 그대로 유지하기 때문에 디스크 공간 사용량이 늘어납니다. 백업에 오랜 시간이 걸리거나 조직에서 정기적으로 업데이트되는 추출을 많이 사용하는 경우 임시 디스크 공간 사용량이 상당히 증가할 수 있습니다. 이러한 임시 파일은 백업이 완료된 후 제거됩니다.

다음 표에는 노드가 리포지토리, 파일 저장소, 컨트롤러 또는 이들의 조합을 호스팅하는지 여부를 기준으로 백업에 대한 디스크 공간 요구 사항이 나와 있습니다. 다중 노드 Tableau Server 환경에서는 각 노드의 필요 디스크 공간을 예측해야 합니다.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>리포지토리</th><th>파일 저장소</th><th>컨트롤러</th><th>필요한 디스크 공간</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x 리포지토리 데이터 + 250MB</p><p>리포지토리 데이터의 예상 크기를 얻으려면 <code>&lt;data directory&gt;/pgsql/data/base</code> 디렉터리의 크기를 확인하십시오.</p><p>리포지토리 데이터의 정확한 크기를 구하려면 백업 파일을 열고 workgroup.pg_dump 파일 크기를 사용하십시오.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>&nbsp;</td><td><p>1.5x 파일 저장소 데이터</p><p>파일 저장소 데이터(추출, 흐름 등)의 예상 크기를 얻으려면 <code>&lt;data directory&gt;/dataengine</code> 디렉터리의 크기를 확인하십시오.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>3x 리포지토리 데이터 + 250MB + 2.5x 파일 저장소 데이터</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>&nbsp;</td><td>3x 리포지토리 데이터 + 250MB + 1.5x 파일 저장소 데이터</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>3x 리포지토리 데이터 + 250MB + 1.5x 파일 저장소 데이터</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>3x 리포지토리 데이터 + 250MB + 2.5x 파일 저장소 데이터</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td>3x 리포지토리 데이터 + 250MB + 1.5x 파일 저장소 데이터</td></tr></tbody></table>

#### 복원 디스크 공간 요구 사항

데이터베이스 복원 프로세스가 성공적으로 실행되려면 충분한 디스크 공간이 있어야 합니다.

Tableau Server를 복원하려면:

- 컨트롤러 노드에는 최소한 백업 아카이브 크기와 동일한 여유 공간이 필요합니다.
- 리포지토리 노드에는 백업 아카이브의 리포지토리 데이터 크기 세 배에 250MB와 pgsql 데이터 디렉터리의 크기를 더한 크기 이상인 여유 공간이 필요합니다.
- 파일 저장소 노드에는 백업 아카이브의 dataengine 폴더 크기 두 배 이상인 여유 공간이 필요합니다.

## 사이트 내보내기 및 가져오기

사이트 내보내기 및 가져오기에는 백업 및 복원 프로세스와 마찬가지로 충분한 디스크 공간이 필요합니다. 최소한 내보낸 파일을 위한 충분한 공간이 있어야 합니다. 사이트 내보내기 및 가져오기를 수행할 때 백업 및 복원 요구 사항을 필요한 디스크 공간 크기에 대한 지침으로 사용할 수 있습니다.

내보내기 파일은 TSM `basefilepath.site_export.exports` 변수에 정의된 디렉터리에 생성됩니다. 자세한 내용은 [tsm sites export](https://help.tableau.com/current/server/ko-kr/cli_sites_tsm.htm#TSMExport)를 참조하십시오.

파일 경로 및 파일 경로를 변경하는 방법에 대한 자세한 내용은 [tsm 파일 경로](https://help.tableau.com/current/server/ko-kr/cli_default_filepaths_tsm.htm)를 참조하십시오.