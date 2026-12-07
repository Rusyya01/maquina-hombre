import { Icon } from '../../../components/Icon';
import type { ClientDocument } from '../types/client.types';

export interface DocumentsTabProps {
  documents: ClientDocument[];
  clientName: string;
}

const PLANNED_DOC_FEATURES = [
  'Plantillas Word administrables (.docx)',
  'Variables dinámicas vinculadas a la ficha y operaciones del cliente',
  'Generación documental automatizada',
  'Conversión a PDF mediante iLovePDF API',
  'Descarga segura de documentos PDF',
  'Historial y auditoría documental por cliente',
];

export function DocumentsTab({ documents, clientName }: DocumentsTabProps) {
  return (
    <div className="tab-stack">
      <div className="tab-intro-bar">
        <div>
          <h2>Documentos del cliente ({documents.length})</h2>
          <p>
            Espacio preparado para la futura gestión documental asociada a{' '}
            <strong>{clientName}</strong>. Las integraciones externas permanecen
            desconectadas en esta etapa.
          </p>
        </div>
        <span className="pending-status-pill">
          <Icon name="info" width={14} height={14} />
          <span>Integración documental pendiente</span>
        </span>
      </div>

      <div className="documents-planned-card">
        <div className="documents-planned-header">
          <span className="documents-planned-icon" aria-hidden="true">
            <Icon name="fileText" width={24} height={24} />
          </span>
          <div>
            <h3>Módulo documental en preparación</h3>
            <p>
              No se simulan descargas ni generación real de archivos hasta integrar el
              backend Laravel y las APIs correspondientes.
            </p>
          </div>
        </div>

        <ul className="documents-planned-list">
          {PLANNED_DOC_FEATURES.map((feature) => (
            <li key={feature}>
              <Icon name="check" width={15} height={15} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
