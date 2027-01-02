---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c403d6a9616114e6d6e75656aa15831ba324155c3cce089c64850f2741b66282
title: 추출용 백그라운드 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d72af1702e92b54fe4d99d139d65ee408895e54a517baa7f9712cdda0370c62
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출용 백그라운드 작업

추출용 백그라운드 작업 뷰에는 서버에서 실행되는 추출 관련 작업이 표시됩니다. 이 뷰는 최근 30일 동안의 Tableau Cloud 활동에 대한 스냅샷을 제공합니다.

![시계열 그래프는 지난 7일 동안 서버에서 실행된 추출 수를 표시하고, 막대 차트는 성공한 추출과 실패한 추출의 수를 일별로 보여줍니다.](/tableau/current/ko-kr/online/ko-kr/Img/adminview_extract.png)

## 이 뷰 이해

이 미리 구축된 관리 뷰를 보다 잘 이해할 수 있도록 다음 사항을 확인하십시오.

- “이 서버에서 실행한 추출” 테이블에는 일정에 지정된 기간에 실행된 추출이 나열됩니다.
- 성공 또는 오류를 클릭하여 상태를 기반으로 테이블을 필터링할 수 있습니다.
- 또한 특정 작업을 클릭하여 선택한 작업에 대한 “추출에 걸린 시간” 그래프를 업데이트할 수 있습니다.
- “성공하거나 실패한 일별 추출 수” 테이블은 작업의 상태(성공 또는 실패)에 따라 업데이트되지만 성공하거나 실패한 추출의 개수는 변경되지 않습니다.

### 상태

작업의 상태는 성공 또는 오류일 수 있습니다.

<table class="table--plain"><thead><tr class="Head-Header1"><th>아이콘</th><th>설명</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/ko-kr/Img/icon_adminview_error.png" alt="관리자 뷰 오류 아이콘입니다."></td><td><b>오류</b> - 서버에서 작업을 완료하지 못했습니다.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/ko-kr/Img/icon_adminview_success.png" alt="관리자 뷰 성공 아이콘입니다."></td><td><b>성공</b> - 서버에서 작업을 완료했습니다.</td></tr></tbody></table>

### 작업 세부 정보 보기

작업에 대한 세부 정보를 보려면 성공 또는 오류 아이콘을 마우스오버합니다.

![데이터 추출 상태에 대한 정보입니다.](/tableau/current/ko-kr/online/ko-kr/Img/adminview_extract_details.png)

#### 작업 세부 정보의 오류

새로 고침 작업이 시간 제한에 도달하면 작업 세부 정보에 다음 오류 중 하나가 표시될 수 있습니다.

- _쿼리 시간 리소스 제한(7200초)이 초과되었습니다._
- _com.tableau.nativeapi.dll.TableauCancelException: 작업이 취소되었습니다._
- _쿼리 시간 리소스 제한(8100초)이 초과되었습니다._

새로 고침 작업의 시간 제한에 대한 자세한 내용과 이 오류의 해결을 위한 제안 사항은 [추출 새로 고침에 대한 시간 제한](https://help.tableau.com/current/online/ko-kr/schedule_add.htm#timeout)을 참조하십시오.