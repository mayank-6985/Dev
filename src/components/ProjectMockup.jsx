import { ScanFace } from "lucide-react";

export function ProjectMockup({ visualType }) {
  if (visualType === "gst-erp") {
    return (
      <div className="mock-frame" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-bar-dots">
            <i />
            <i />
            <i />
          </span>
          <span>GST Desktop ERP · Electron</span>
          <span>PG · Prisma</span>
        </div>
        <div className="mock-gst-body">
          <div className="mock-gst-side">
            <span className="mock-nav-pill is-on">Invoices</span>
            <span className="mock-nav-pill">Parties</span>
            <span className="mock-nav-pill">Inventory</span>
            <span className="mock-nav-pill">GST Tax</span>
          </div>
          <div className="mock-gst-main">
            <div className="mock-ledger-head">
              <span>REF / MODULE</span>
              <span>TAX</span>
              <span>STATUS</span>
            </div>
            <div className="mock-ledger-table">
              <div className="mock-ledger-row">
                <span>INV-0421</span>
                <span>CGST/SGST</span>
                <span>CRUD OK</span>
              </div>
              <div className="mock-ledger-row">
                <span>INV-0422</span>
                <span>IGST</span>
                <span>SYNCED</span>
              </div>
              <div className="mock-ledger-row">
                <span>LEDGER-09</span>
                <span>REL DB</span>
                <span>VALID</span>
              </div>
            </div>
            <div className="mock-status-strip">
              <span>Cross-Platform Desktop</span>
              <span>PostgreSQL Ready</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "hardware-erp") {
    return (
      <div className="mock-frame" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-bar-dots">
            <i />
            <i />
            <i />
          </span>
          <span>Hardware ERP · API &amp; Schema</span>
          <span>Node / Express</span>
        </div>
        <div className="mock-hw-body">
          <div className="mock-api-list">
            <div className="mock-api-row">
              <span className="mock-method">GET</span>
              <span>/api/inventory</span>
            </div>
            <div className="mock-api-row">
              <span className="mock-method is-post">POST</span>
              <span>/api/orders</span>
            </div>
            <div className="mock-api-row">
              <span className="mock-method">GET</span>
              <span>/api/suppliers</span>
            </div>
            <div className="mock-api-row">
              <span className="mock-method is-post">PUT</span>
              <span>/api/stock/:id</span>
            </div>
          </div>
          <div className="mock-schema">
            <div className="mock-entity">
              <div className="mock-entity-title">
                <span>products</span>
                <em>PK id</em>
              </div>
              <div className="mock-entity-cols">sku, name, qty, supplier_id</div>
            </div>
            <div className="mock-entity">
              <div className="mock-entity-title">
                <span>order_items</span>
                <em>FK order_id</em>
              </div>
              <div className="mock-entity-cols">product_id, unit_price, qty</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "hrms") {
    return (
      <div className="mock-frame" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-bar-dots">
            <i />
            <i />
            <i />
          </span>
          <span>Atalkarya HRMS Suite</span>
          <span>React / Node</span>
        </div>
        <div className="mock-hrms-body">
          <div className="mock-hrms-pane">
            <span className="mock-pane-label">Admin Panel</span>
            <div className="mock-skeleton is-sm" />
            <div className="mock-bars">
              <span style={{ height: "42%" }} />
              <span style={{ height: "68%" }} className="is-accent" />
              <span style={{ height: "54%" }} />
              <span style={{ height: "86%" }} className="is-accent" />
              <span style={{ height: "62%" }} />
            </div>
          </div>
          <div className="mock-hrms-pane">
            <span className="mock-pane-label">Employee Portal</span>
            <div className="mock-avatar-line">
              <span className="mock-avatar" />
              <div className="mock-avatar-meta">
                <div className="mock-skeleton" />
                <div className="mock-skeleton is-sm" />
              </div>
            </div>
            <div className="mock-skeleton" />
            <div className="mock-skeleton is-sm" />
            <div className="mock-skeleton" />
          </div>
          <div className="mock-hrms-pane">
            <span className="mock-pane-label">Attendance</span>
            <div className="mock-scan">
              <ScanFace size={22} strokeWidth={1.8} />
              <span>GEO + FACE</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-bar">
        <span className="mock-bar-dots">
          <i />
          <i />
          <i />
        </span>
        <span>PixsyGlobal · Web &amp; Admin</span>
        <span>React / Python</span>
      </div>
      <div className="mock-pixsy-body">
        <div className="mock-web-card">
          <span className="mock-pane-label">Public Website</span>
          <div className="mock-hero-block">React.js Frontend</div>
          <div className="mock-card-row">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-skeleton" />
        </div>
        <div className="mock-admin-card">
          <span className="mock-pane-label">Nested Admin</span>
          <div className="mock-route-tree">
            <div>/admin</div>
            <div className="is-nested">/dashboard</div>
            <div className="is-nested">/content</div>
          </div>
          <div className="mock-py-badge">Python Backend API</div>
        </div>
      </div>
    </div>
  );
}
