/**
 * REI PET HOME — estrutura inicial do banco Google Planilhas.
 * Execute initializeReiPet() no editor do Google Apps Script.
 * Esta etapa cria a planilha e suas abas; ainda não publica uma API.
 */

const REI_PET_SHEETS = {
  Products: ['id','name','unit','active','minimum_stock','sale_price','created_at','updated_at'],
  StockLots: ['id','product_id','purchase_id','quantity_initial','quantity_remaining','unit_cost','received_at','created_at'],
  Sales: ['id','occurred_at','operator_email','payment_method','gross_total','discount_total','net_total','status','offline_id','created_at'],
  SaleItems: ['id','sale_id','product_id','product_name_snapshot','quantity','unit','unit_price','line_total','cost_total'],
  Expenses: ['id','occurred_at','operator_email','description','category','payment_method','amount','status','created_at'],
  Purchases: ['id','supplier','invoice_number','purchased_at','due_date','payment_status','subtotal','freight','discount','total','created_by','created_at'],
  PurchaseItems: ['id','purchase_id','product_id','product_name_snapshot','quantity','unit','unit_cost','line_total'],
  CashSessions: ['id','opened_at','opened_by','opening_amount','closed_at','closed_by','expected_amount','counted_amount','difference','status'],
  CashMovements: ['id','cash_session_id','occurred_at','type','description','payment_method','amount','reference_id','operator_email'],
  Users: ['email','display_name','role','active','created_at','updated_at'],
  AuditLog: ['id','occurred_at','actor_email','action','entity_type','entity_id','details_json'],
  Settings: ['key','value','updated_at']
};

function initializeReiPet() {
  const props = PropertiesService.getScriptProperties();
  let spreadsheetId = props.getProperty('REI_PET_SPREADSHEET_ID');
  let spreadsheet;

  if (spreadsheetId) {
    spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  } else {
    spreadsheet = SpreadsheetApp.create('REI PET HOME — Banco de Dados');
    spreadsheetId = spreadsheet.getId();
    props.setProperty('REI_PET_SPREADSHEET_ID', spreadsheetId);
  }

  Object.keys(REI_PET_SHEETS).forEach(function(sheetName) {
    let sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) sheet = spreadsheet.insertSheet(sheetName);
    const headers = REI_PET_SHEETS[sheetName];
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    } else {
      const existing = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getValues()[0];
      const hasHeader = existing.some(function(value) { return String(value).trim() !== ''; });
      if (!hasHeader) sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#183b32')
      .setFontColor('#ffffff');
    sheet.autoResizeColumns(1, headers.length);
    if (!sheet.getFilter() && sheet.getLastRow() > 1) {
      sheet.getRange(1, 1, sheet.getLastRow(), headers.length).createFilter();
    }
  });

  const adminEmail = Session.getEffectiveUser().getEmail();
  if (adminEmail) {
    const users = spreadsheet.getSheetByName('Users');
    const values = users.getDataRange().getValues();
    const exists = values.slice(1).some(function(row) {
      return String(row[0]).toLowerCase() === adminEmail.toLowerCase();
    });
    if (!exists) {
      users.appendRow([adminEmail, 'Administrador REI PET', 'owner', true, new Date(), new Date()]);
    }
    props.setProperty('REI_PET_ADMIN_EMAIL', adminEmail);
  }

  const settings = spreadsheet.getSheetByName('Settings');
  const settingRows = settings.getDataRange().getValues();
  if (settingRows.length < 2) {
    settings.appendRow(['database_version', '1', new Date()]);
    settings.appendRow(['timezone', 'America/Recife', new Date()]);
    settings.appendRow(['currency', 'BRL', new Date()]);
  }

  return {
    message: 'Estrutura inicial criada com sucesso.',
    spreadsheetName: spreadsheet.getName(),
    spreadsheetUrl: spreadsheet.getUrl(),
    tabsCreated: Object.keys(REI_PET_SHEETS)
  };
}

/** Retorna informações do banco ao administrador que executa a função no editor. */
function getReiPetDatabaseInfo() {
  const id = PropertiesService.getScriptProperties().getProperty('REI_PET_SPREADSHEET_ID');
  if (!id) throw new Error('Banco ainda não inicializado. Execute initializeReiPet().');
  const spreadsheet = SpreadsheetApp.openById(id);
  return {
    name: spreadsheet.getName(),
    url: spreadsheet.getUrl(),
    sheets: spreadsheet.getSheets().map(function(sheet) { return sheet.getName(); })
  };
}
