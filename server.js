<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Riley & Co. Quotation Builder</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header class="site-header no-print">
    <div class="container nav-wrap">
      <a class="logo-link" href="index.html"><img src="assets/riley-logo.png" alt="Riley & Co. logo" /></a>
      <nav class="site-nav open" style="position:static;display:flex;border:0;box-shadow:none;padding:0;flex-direction:row">
        <a href="index.html">Website</a>
        <button class="btn small" id="printBtn" type="button">Print / Save PDF</button>
      </nav>
    </div>
  </header>

  <main class="builder-layout">
    <aside class="builder-sidebar no-print">
      <span class="eyebrow">Admin tool</span>
      <h1 style="font-size:2.1rem;margin-bottom:12px">Quotation Builder</h1>
      <p style="color:var(--muted)">Create estimates like Wave: add customer details, line items, VAT, terms, save, and print to PDF.</p>

      <div class="builder-toolbar">
        <button class="btn small" id="saveQuoteBtn" type="button">Save Quote</button>
        <button class="btn secondary small" id="loadQuotesBtn" type="button">Load Saved</button>
        <button class="btn secondary small" id="addItemBtn" type="button">Add Item</button>
        <button class="btn danger small" id="clearBtn" type="button">Clear</button>
      </div>
      <p class="status" id="saveStatus"></p>

      <form id="quoteForm">
        <div class="form-row">
          <label for="adminPin">Admin PIN</label>
          <input id="adminPin" placeholder="From .env ADMIN_PIN" />
        </div>

        <div class="form-grid">
          <div class="form-row">
            <label for="estimateNumber">Estimate #</label>
            <input id="estimateNumber" value="2" />
          </div>
          <div class="form-row">
            <label for="customerRef">Customer Ref</label>
            <input id="customerRef" value="Kaddoura 001" />
          </div>
          <div class="form-row">
            <label for="estimateDate">Estimate Date</label>
            <input id="estimateDate" type="date" />
          </div>
          <div class="form-row">
            <label for="validUntil">Valid Until</label>
            <input id="validUntil" type="date" />
          </div>
        </div>

        <div class="form-row">
          <label for="projectTitle">Project Title</label>
          <input id="projectTitle" value="Warehouse Floor Painting" />
        </div>
        <div class="form-row">
          <label for="customerName">Bill To</label>
          <input id="customerName" value="Kaddoura Construction" />
        </div>
        <div class="form-row">
          <label for="customerContact">Customer Contact</label>
          <input id="customerContact" value="+260777732777 info@kaddoura.co.za" />
        </div>

        <div class="form-grid">
          <div class="form-row">
            <label for="currency">Currency</label>
            <input id="currency" value="ZK" />
          </div>
          <div class="form-row">
            <label for="vatRate">VAT %</label>
            <input id="vatRate" type="number" step="0.01" value="16" />
          </div>
        </div>

        <h3 style="margin:20px 0 10px">Items</h3>
        <div id="itemsContainer"></div>

        <div class="form-row">
          <label for="paymentTerms">Payment Terms</label>
          <input id="paymentTerms" value="50% deposit, balance on completion" />
        </div>
        <div class="form-grid">
          <div class="form-row">
            <label for="validityDays">Validity Days</label>
            <input id="validityDays" type="number" value="30" />
          </div>
          <div class="form-row">
            <label for="completionDays">Completion Days</label>
            <input id="completionDays" type="number" value="7" />
          </div>
        </div>
        <div class="form-row">
          <label for="preparedBy">Prepared By</label>
          <input id="preparedBy" value="Glenda Kunda" />
        </div>
        <div class="form-row">
          <label for="notes">Extra Notes</label>
          <textarea id="notes">Prices are in Zambian Kwacha (ZMW) and inclusive of 16% VAT as shown.
Labour is based on estimated measurements; final quantity to be confirmed on site.</textarea>
        </div>
      </form>

      <h3 style="margin:20px 0 10px">Saved Quotes</h3>
      <div id="savedQuotes"></div>
    </aside>

    <section class="builder-preview">
      <article class="quote-paper" id="quotePreview">
        <div class="quote-head">
          <div>
            <p style="color:#999;font-weight:800">BILL TO</p>
            <p id="pCustomerName" style="font-weight:800;margin-top:4px"></p>
            <p id="pCustomerContact" style="margin-top:22px"></p>
            <img src="assets/riley-logo.png" alt="Riley & Co. logo" />
          </div>
          <div class="quote-meta">
            <div class="meta-row"><strong>Estimate Number:</strong><span id="pEstimateNumber"></span></div>
            <div class="meta-row"><strong>Customer Ref:</strong><span id="pCustomerRef"></span></div>
            <div class="meta-row"><strong>Estimate Date:</strong><span id="pEstimateDate"></span></div>
            <div class="meta-row"><strong>Valid Until:</strong><span id="pValidUntil"></span></div>
            <div class="total-strip"><span>Grand Total (ZMW):</span><span id="pStripTotal"></span></div>
            <div class="quote-title">QUOTATION</div>
            <div class="quote-subtitle" id="pProjectTitle"></div>
            <div class="quote-company">Riley Facilities & Maintenance</div>
          </div>
        </div>

        <table class="quote-table">
          <thead>
            <tr>
              <th>Items</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody id="pItems"></tbody>
        </table>

        <div class="totals">
          <div class="row"><strong>Subtotal:</strong><span id="pSubtotal"></span></div>
          <div class="row"><span>VAT <span id="pVatRate"></span>%:</span><span id="pVat"></span></div>
          <div class="row grand"><strong>Grand Total (ZMW):</strong><strong id="pGrandTotal"></strong></div>
        </div>

        <div class="terms">
          <h3>Notes / Terms</h3>
          <p id="pNotes"></p>
          <p style="margin-top:10px">Quotation validity: <span id="pValidityDays"></span> days from date of issue.</p>
          <p>Payment terms: <span id="pPaymentTerms"></span></p>
          <p>Lead time / completion period: <span id="pCompletionDays"></span> working days, subject to site readiness.</p>
          <p style="margin-top:16px">Prepared by: <strong id="pPreparedBy"></strong></p>
          <p>For and on behalf of Riley Facilities and Maintenance Limited</p>
        </div>
      </article>
    </section>
  </main>

  <script src="js/quote.js"></script>
</body>
</html>
