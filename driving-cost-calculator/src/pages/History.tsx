import React, { useState } from 'react';
import { Clock, Trash2, ChevronRight, Car, Fuel, Coins, MapPin, X, Check } from 'lucide-react';
import { useStore } from '../store/useStore';
import { CalculationRecord } from '../types';

const History: React.FC = () => {
  const { records, deleteRecord, clearRecords } = useStore();
  const [selectedRecord, setSelectedRecord] = useState<CalculationRecord | null>(null);
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return `今天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    } else if (days === 1) {
      return `昨天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这条记录吗？')) {
      deleteRecord(id);
    }
  };

  const handleClearAll = () => {
    clearRecords();
    setShowClearConfirm(false);
  };

  const toggleCompareSelection = (id: string) => {
    if (selectedRecords.includes(id)) {
      setSelectedRecords(selectedRecords.filter((r) => r !== id));
    } else {
      setSelectedRecords([...selectedRecords, id]);
    }
  };

  const compareRecords = () => {
    const selected = records.filter((r) => selectedRecords.includes(r.id));
    setSelectedRecord(selected as any);
    setIsCompareMode(false);
  };

  if (records.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <Clock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-600 mb-2">暂无历史记录</h3>
          <p className="text-slate-500">计算费用后会自动保存到这里</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="max-w-md mx-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            历史记录
          </h2>
          <div className="flex gap-2">
            {!isCompareMode ? (
              <>
                <button
                  onClick={() => setIsCompareMode(true)}
                  className="px-3 py-1.5 text-sm bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all"
                >
                  对比模式
                </button>
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
                >
                  清除全部
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setIsCompareMode(false);
                  setSelectedRecords([]);
                }}
                className="px-3 py-1.5 text-sm bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all"
              >
                退出对比
              </button>
            )}
          </div>
        </div>

        {isCompareMode && selectedRecords.length >= 2 && (
          <button
            onClick={compareRecords}
            className="w-full mb-4 py-3 px-4 rounded-xl font-medium bg-green-600 text-white hover:bg-green-700 shadow-lg transition-all"
          >
            对比选中的 {selectedRecords.length} 条记录
          </button>
        )}

        <div className="space-y-3">
          {records.map((record) => (
            <div
              key={record.id}
              onClick={() => !isCompareMode && setSelectedRecord(record)}
              className={`bg-white rounded-2xl shadow-sm p-4 transition-all cursor-pointer ${
                isCompareMode ? 'hover:shadow-md' : 'hover:shadow-md hover:scale-[1.02]'
              } ${selectedRecords.includes(record.id) ? 'ring-2 ring-blue-500 bg-blue-50' : ''}`}
            >
              {isCompareMode ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedRecords.includes(record.id)
                          ? 'bg-blue-600 border-blue-600'
                          : 'border-slate-300'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompareSelection(record.id);
                      }}
                    >
                      {selectedRecords.includes(record.id) && (
                        <Check className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-800">
                        ¥{record.totalCost.toFixed(2)}
                      </div>
                      <div className="text-sm text-slate-500">{formatDate(record.date)}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-600">
                      <Car className="w-4 h-4 inline mr-1" />
                      {record.distance}公里
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-slate-800">
                      ¥{record.totalCost.toFixed(2)}
                    </div>
                    <div className="text-sm text-slate-500 mt-1">{formatDate(record.date)}</div>
                    {record.notes && (
                      <div className="text-xs text-slate-400 mt-1 truncate max-w-xs">
                        {record.notes}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm text-slate-600">
                        <Car className="w-4 h-4 inline mr-1" />
                        {record.distance}公里
                      </div>
                      {record.isHighway && (
                        <div className="text-sm text-blue-600">
                          <MapPin className="w-4 h-4 inline mr-1" />
                          高速
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </div>
                </div>
              )}

              {!isCompareMode && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    <Fuel className="w-3 h-3 inline mr-1" />
                    油耗 {record.fuelConsumption}L/百公里
                  </div>
                  <div className="text-xs text-slate-500">
                    <Coins className="w-3 h-3 inline mr-1" />
                    油价 ¥{record.fuelPrice}元/升
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedRecord && !isCompareMode && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">记录详情</h3>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-2 hover:bg-slate-100 rounded-full transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-mono font-bold text-blue-600">
                  ¥{selectedRecord.totalCost.toFixed(2)}
                </div>
                <div className="text-sm text-slate-500 mt-2">
                  {formatDate(selectedRecord.date)}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 px-4 bg-slate-50 rounded-xl">
                  <span className="text-slate-600">行驶里程</span>
                  <span className="font-mono font-bold text-slate-800">
                    {selectedRecord.distance} 公里
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 px-4 bg-slate-50 rounded-xl">
                  <span className="text-slate-600">油耗</span>
                  <span className="font-mono font-bold text-slate-800">
                    {selectedRecord.fuelConsumption} 升/百公里
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 px-4 bg-slate-50 rounded-xl">
                  <span className="text-slate-600">油价</span>
                  <span className="font-mono font-bold text-slate-800">
                    ¥{selectedRecord.fuelPrice}/升
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 px-4 bg-slate-50 rounded-xl">
                  <span className="text-slate-600">路线类型</span>
                  <span className={`font-bold ${selectedRecord.isHighway ? 'text-blue-600' : 'text-green-600'}`}>
                    {selectedRecord.isHighway ? '高速公路' : '普通道路'}
                  </span>
                </div>
                
                <div className="border-t border-slate-200 pt-4 mt-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-600">油费</span>
                    <span className="font-mono font-bold text-slate-800">
                      ¥{selectedRecord.fuelCost.toFixed(2)}
                    </span>
                  </div>
                  {selectedRecord.isHighway && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-slate-600">高速费</span>
                      <span className="font-mono font-bold text-slate-800">
                        ¥{selectedRecord.highwayFee.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {selectedRecord.parkingFee > 0 && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-slate-600">停车费</span>
                      <span className="font-mono font-bold text-slate-800">
                        ¥{selectedRecord.parkingFee.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                {selectedRecord.notes && (
                  <div className="mt-4 p-4 bg-amber-50 rounded-xl">
                    <div className="text-sm text-amber-800">
                      <strong>备注：</strong>{selectedRecord.notes}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleDelete(selectedRecord.id)}
                className="w-full mt-6 py-3 px-4 rounded-xl font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-all flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                删除此记录
              </button>
            </div>
          </div>
        </div>
      )}

      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-2">确认清除全部记录</h3>
            <p className="text-slate-600 mb-6">此操作无法撤销，所有历史记录将被永久删除。</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 py-3 px-4 rounded-xl font-medium bg-red-600 text-white hover:bg-red-700 transition-all"
              >
                确认清除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
