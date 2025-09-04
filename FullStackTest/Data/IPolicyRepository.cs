using System.Collections.Generic;

namespace FullStackTest.Data
{
    public interface IPolicyRepository
    {
        IEnumerable<Policy> Get();

        void Add(Policy policy);

        void Update(Policy policy);

        bool Remove(int policyNumber);
    }
}