import React, { useEffect, useState } from 'react';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    const endpoint = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/activities/`;
    console.log('Fetching from:', endpoint);
    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        const results = data.results || data;
        setActivities(results);
        setLoading(false);
        console.log('Fetched activities:', results);
      })
      .catch(err => { console.error('Error fetching activities:', err); setLoading(false); });
  }, []);

  // Count-up animation for numbers
  const CountUp = ({ end }) => {
    const [val, setVal] = useState(0);
    useEffect(() => {
      let start = 0;
      const duration = 800;
      const step = Math.ceil((end || 0) / (duration / 16));
      const interval = setInterval(() => {
        start += step;
        if (start >= end) {
          setVal(end);
          clearInterval(interval);
        } else {
          setVal(start);
        }
      }, 16);
      return () => clearInterval(interval);
    }, [end]);
    return <span>{val}</span>;
  };

  return (
    <div className="card mb-4 animate-fade-in">
      <div className="card-body">
        <h2 className="card-title mb-4"><i className="bi bi-activity text-info me-2"></i>Activities</h2>
        {loading ? (
          <div className="d-flex justify-content-center align-items-center" style={{height: '120px'}}>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered animate-slide-up">
              <thead className="thead-dark">
                <tr>
                  <th>#</th>
                  {activities[0] && Object.keys(activities[0]).map((key) => (
                    <th key={key}>{key}</th>
                  ))}
                  <th>Badge</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity, idx) => (
                  <tr key={activity.id || idx} className="table-row-hover" style={{cursor:'pointer'}} onClick={() => setSelected(activity)} data-bs-toggle="tooltip" title="Clique para ver detalhes">
                    <td><span className="badge bg-gradient-primary fs-6">{idx+1}</span></td>
                    {Object.entries(activity).map(([key, val], i) => (
                      <td key={i} className={typeof val === 'number' ? 'fw-bold text-success' : ''}>
                        {typeof val === 'number' ? <CountUp end={val}/> : val}
                      </td>
                    ))}
                    <td>
                      {idx === 0 && <span className="badge bg-warning text-dark">Top 1</span>}
                      {idx === 1 && <span className="badge bg-secondary">Top 2</span>}
                      {idx === 2 && <span className="badge bg-info text-dark">Top 3</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal para detalhes */}
        {selected && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{background:'rgba(0,0,0,0.3)'}}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content animate-fade-in">
                <div className="modal-header">
                  <h5 className="modal-title">Detalhes da Atividade</h5>
                  <button type="button" className="btn-close" aria-label="Close" onClick={() => setSelected(null)}></button>
                </div>
                <div className="modal-body">
                  {Object.entries(selected).map(([k,v]) => (
                    <div key={k} className="mb-2">
                      <strong>{k}:</strong> {v}
                    </div>
                  ))}
                </div>
                <div className="modal-footer">
                  <button className="btn btn-primary" onClick={() => setSelected(null)}>Fechar</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;
